const axios = require('axios');
const Complaint = require('../models/Complaint');
const Scheme = require('../models/Scheme');
const { SCHEME_TRANSLATIONS } = require('../data/schemeTranslationsData');

// Category translations
const CATEGORY_TRANSLATIONS = {
  'Water Supply': { te: 'నీటి సరఫరా', hi: 'जल आपूर्ति' },
  'Road Problems': { te: 'రోడ్డు సమస్యలు', hi: 'सड़क समस्याएं' },
  'Roads & Infrastructure': { te: 'రోడ్లు & మౌలిక సదుపాయాలు', hi: 'सड़क एवं अवसंरचना' },
  'Sanitation & Drainage': { te: 'పారిశుధ్యం & డ్రైనేజీ', hi: 'स्वच्छता एवं जल निकासी' },
  'Sanitation & Waste': { te: 'పారిశుధ్యం & వ్యర్థాలు', hi: 'स्वच्छता एवं अपशिष्ट' },
  'Electricity': { te: 'విద్యుత్', hi: 'बिजली' },
  'Healthcare': { te: 'వైద్య & ఆరోగ్యం', hi: 'स्वास्थ्य सेवा' },
  'Education': { te: 'విద్య', hi: 'शिक्षा' },
  'Agriculture': { te: 'వ్యవసాయం', hi: 'कृषि' },
  'Employment': { te: 'ఉపాధి', hi: 'रोजगार' },
  'Welfare Schemes': { te: 'సంక్షేమ పథకాలు', hi: 'कल्याणकारी योजनाएं' },
  'Public Issues': { te: 'ప్రజా సమస్యలు', hi: 'सार्वजनिक मुद्दे' },
  'Other': { te: 'ఇతర సమస్యలు', hi: 'अन्य समस्याएं' },
};

// Status translations
const STATUS_TRANSLATIONS = {
  'Pending': { te: 'పెండింగ్', hi: 'लंबित' },
  'In Progress': { te: 'పురోగతిలో ఉంది', hi: 'प्रगति पर' },
  'Resolved': { te: 'పరిష్కరించబడింది', hi: 'समाधान हो चुका' },
  'Rejected': { te: 'తిరస్కరించబడింది', hi: 'अस्वीकृत' },
};

// Helper to sanitize complaint for safe officer advisory viewing (no citizen private PII)
const sanitizeComplaint = (c, language = 'en') => {
  const cat = c.category || 'Public Issues';
  const st = c.status || 'Pending';
  return {
    complaintId: c.complaintId || 'CMP-REF',
    category: (language !== 'en' && CATEGORY_TRANSLATIONS[cat]?.[language]) ? CATEGORY_TRANSLATIONS[cat][language] : cat,
    status: (language !== 'en' && STATUS_TRANSLATIONS[st]?.[language]) ? STATUS_TRANSLATIONS[st][language] : st,
    district: c.district || 'Andhra Pradesh',
    mandal: c.mandal || '',
    village: c.village || '',
    location: [c.village, c.mandal, c.district].filter(Boolean).join(', ') || 'Andhra Pradesh',
    date: c.date || c.createdAt || new Date(),
    descriptionSnippet: c.description
      ? (c.description.length > 180 ? c.description.substring(0, 177) + '...' : c.description)
      : 'No description provided.',
  };
};

// Helper to sanitize scheme for display in recommendations
const sanitizeScheme = (s, language = 'en') => {
  const nameEn = typeof s.name === 'object' ? s.name.en : (s.name || 'Welfare Scheme');
  const matched = SCHEME_TRANSLATIONS[nameEn] || 
    Object.entries(SCHEME_TRANSLATIONS).find(([key]) => 
      key.toLowerCase().trim() === nameEn.toLowerCase().trim() ||
      key.toLowerCase().includes(nameEn.toLowerCase().split('(')[0].trim()) ||
      nameEn.toLowerCase().includes(key.toLowerCase().split('(')[0].trim())
    )?.[1];

  let name = nameEn;
  let keyBenefit = typeof s.benefits === 'object' 
    ? (s.benefits[language] || s.benefits.en) 
    : (s.benefits || s.benefitsDetails?.summary || 'Government assistance and financial support');
  let targetBeneficiary = s.eligibilityCriteria?.targetBeneficiary || 'Eligible rural citizens';

  if (language !== 'en' && matched?.[language]) {
    name = matched[language].name || name;
    keyBenefit = matched[language].benefits || keyBenefit;
    targetBeneficiary = matched[language].intendedFor || targetBeneficiary;
  }

  return {
    id: s._id,
    name,
    nameEn,
    schemeType: s.schemeType || 'Central',
    category: s.category || 'Rural Development',
    keyBenefit,
    portalUrl: s.howToApply?.portalUrl || s.portalUrl || 'https://navasakam.ap.gov.in',
    targetBeneficiary,
  };
};

// Detect intent, categories, and keywords from the officer's question
const analyzeQueryIntent = (questionText = '') => {
  const q = questionText.toLowerCase();

  const intents = {
    isWater: /water|drinking|borewell|pipeline|leak|tanker|tap|jal|pump|నీరు|నీటి|తాగే|బోరు|పైప్|पानी|जल|नल|बोरवेल/i.test(q),
    isRoad: /road|pothole|street|highway|transport|connectivity|tar|bridge|culvert|రోడ్డు|గుంతలు|రవాణా|సడక్|सड़क|गड्ढे|रास्ता/i.test(q),
    isSanitation: /sanitation|drain|drainage|waste|garbage|sewage|cleaning|swachh|smell|dump|మురుగు|కాలువ|చెత్త|పారిశుధ్యం|नाली|कचरा|सफाई|स्वच्छता/i.test(q),
    isElectricity: /electric|power|transformer|voltage|light|current|blackout|outage|wire|విద్యుత్|కరెంట్|ట్రాన్స్‌ఫార్మర్|లైట్లు|बिजली|करंट|ट्रांसफार्मर|वोल्टेज/i.test(q),
    isYouthEmployment: /unemploy|youth|job|skill|work|employment|livelihood|career|training|నిరుద్యోగ|యువత|ఉపాధి|నైపుణ్య|ఉద్యోగ|रोजगार|युवा|बेरोजगार|कौशल|नौकरी/i.test(q),
    isUrgent: /urgent|critical|priority|attention|emergency|pending|immediate|worst|severe|అత్యవసర|ముఖ్యమైన|తక్షణ|త్వరగా|పెండింగ్|तत्काल|आवश्यक|प्राथमिकता|लंबित/i.test(q),
    isSchemes: /scheme|welfare|benefit|subsid|yojana|pension|support|financial assistance|పథకాలు|సంక్షేమ|పెన్షన్|పథకం|రైతు భరోసా|యोजना|कल्याण|पेंशन|सब्सिडी/i.test(q),
    isHealth: /health|hospital|doctor|medicine|clinic|disease|phc|chc|fever|medical|ఆరోగ్యం|ఆసుపత్రి|వైద్య|డాక్టర్|మందులు|स्वास्थ्य|अस्पताल|दवा|डॉक्टर/i.test(q),
    isEducation: /education|school|student|classroom|teacher|college|badi|nadu-nedu|విద్య|పాఠశాల|బడి|విద్యార్థి|ఉపాధ్యాయ|తరగతి|शिक्षा|स्कूल|छात्र|शिक्षक/i.test(q),
    isRuralDev: /rural development|village|priority|prioritise|infrastructure|grama|panchayat|action|గ్రామీణ|అభివృద్ధి|పంచాయతీ|సచివాలయం|ग्रामीण|विकास|गांव|पंचायत/i.test(q),
  };

  // Detect District Entities across Andhra Pradesh
  const apDistricts = [
    'Alluri Sitharama Raju', 'Anakapalli', 'Ananthapuramu', 'Annamayya', 'Bapatla',
    'Chittoor', 'Dr. B.R. Ambedkar Konaseema', 'East Godavari', 'Eluru', 'Guntur',
    'Kakinada', 'Krishna', 'Kurnool', 'Nandyal', 'NTR', 'Palnadu', 'Parvathipuram Manyam',
    'Prakasam', 'Srikakulam', 'Sri Potti Sriramulu Nellore', 'Sri Sathya Sai',
    'Tirupati', 'Visakhapatnam', 'Vizianagaram', 'West Godavari', 'YSR Kadapa'
  ];

  let detectedDistrict = null;
  for (const d of apDistricts) {
    if (q.includes(d.toLowerCase())) {
      detectedDistrict = d;
      break;
    }
  }

  return { intents, detectedDistrict, rawQuery: questionText };
};

/**
 * Retrieve real database evidence:
 * - Matching complaints from MongoDB
 * - Total complaints count and category counts
 * - Matching schemes from MongoDB
 */
const fetchProjectDataEvidence = async (intentAnalysis, language = 'en') => {
  const { intents, detectedDistrict } = intentAnalysis;

  // Build MongoDB Complaint Filter
  const complaintFilter = {};
  if (detectedDistrict) {
    complaintFilter.district = new RegExp(detectedDistrict, 'i');
  }

  // Map intents to Complaint Categories
  const categoryConditions = [];
  if (intents.isWater) categoryConditions.push('Water Supply');
  if (intents.isRoad) categoryConditions.push('Road Problems');
  if (intents.isSanitation) categoryConditions.push('Sanitation & Drainage');
  if (intents.isElectricity) categoryConditions.push('Electricity');
  if (intents.isHealth) categoryConditions.push('Healthcare');
  if (intents.isEducation) categoryConditions.push('Education');

  if (categoryConditions.length > 0) {
    complaintFilter.category = { $in: categoryConditions };
  }

  let complaintSort = { createdAt: -1 };
  if (intents.isUrgent) {
    complaintSort = { status: 1, createdAt: 1 }; // Pending first, older first
  }

  // Query Real Complaints
  const matchingComplaintsRaw = await Complaint.find(complaintFilter)
    .sort(complaintSort)
    .limit(10)
    .lean();

  const totalComplaintsInDB = await Complaint.countDocuments();
  const pendingComplaintsInDB = await Complaint.countDocuments({ status: 'Pending' });
  const inProgressComplaintsInDB = await Complaint.countDocuments({ status: 'In Progress' });
  const resolvedComplaintsInDB = await Complaint.countDocuments({ status: 'Resolved' });

  // Map intents to Scheme Categories
  const schemeCategoryConditions = [];
  if (intents.isWater || intents.isRuralDev) schemeCategoryConditions.push('Rural Development');
  if (intents.isRoad || intents.isRuralDev) schemeCategoryConditions.push('Transport and Travel Assistance', 'Rural Development');
  if (intents.isSanitation) schemeCategoryConditions.push('Health', 'Rural Development');
  if (intents.isYouthEmployment) schemeCategoryConditions.push('Employment and Unemployment Assistance', 'Skill Development');
  if (intents.isHealth) schemeCategoryConditions.push('Health');
  if (intents.isEducation) schemeCategoryConditions.push('Education', 'Skill Development');
  if (intents.isSchemes) schemeCategoryConditions.push('Financial Assistance', 'Social Welfare', 'Women Empowerment', 'Pension');

  const schemeFilter = { active: true };
  if (schemeCategoryConditions.length > 0) {
    schemeFilter.category = { $in: schemeCategoryConditions };
  }

  const matchingSchemesRaw = await Scheme.find(schemeFilter)
    .sort({ createdAt: 1 })
    .limit(6)
    .lean();

  const totalSchemesInDB = await Scheme.countDocuments({ active: true });

  return {
    complaints: matchingComplaintsRaw.map(c => sanitizeComplaint(c, language)),
    schemes: matchingSchemesRaw.map(s => sanitizeScheme(s, language)),
    stats: {
      totalComplaints: totalComplaintsInDB,
      pendingComplaints: pendingComplaintsInDB,
      inProgressComplaints: inProgressComplaintsInDB,
      resolvedComplaints: resolvedComplaintsInDB,
      totalSchemes: totalSchemesInDB,
      filteredCategoryMatches: matchingComplaintsRaw.length,
      filteredSchemeMatches: matchingSchemesRaw.length,
      detectedDistrict: detectedDistrict || (language === 'te' ? 'ఆంధ్రప్రదేశ్ జిల్లాలు' : language === 'hi' ? 'आंध्र प्रदेश जिले' : 'All Districts (Andhra Pradesh)'),
    },
  };
};

/**
 * Built-in Multilingual GeoAI Decision Support Engine
 * Generates structured 10-section answers in English, Telugu, or Hindi.
 */
const synthesizeRuleBasedStructuredSolution = (question, intentAnalysis, projectData, language = 'en') => {
  const { intents, detectedDistrict } = intentAnalysis;
  const { complaints, schemes, stats } = projectData;

  const isTe = language === 'te';
  const isHi = language === 'hi';

  const districtLabel = detectedDistrict 
    ? (isTe ? `${detectedDistrict} జిల్లా` : isHi ? `${detectedDistrict} जिला` : `${detectedDistrict} District`)
    : (isTe ? 'ఆంధ్రప్రదేశ్ గ్రామీణ ప్రాంతాలు' : isHi ? 'आंध्र प्रदेश ग्रामीण क्षेत्र' : 'Andhra Pradesh Rural Localities');

  const hasMatchingComplaints = complaints.length > 0;

  const possibleCauses = [];
  let problemSummary = '';
  let recommendedSolution = '';
  let priorityLevel = { level: isTe ? 'మధ్యస్థం' : isHi ? 'मध्यम' : 'Medium', reason: '' };
  let recommendedDepartment = { name: '', role: '' };
  let actionPlan = { immediate: '', shortTerm: '', afterward: '' };
  let requiredResources = [];
  let expectedOutcome = { outcome: '', metrics: '', verification: '' };

  // =========================================================================
  // Case A: WATER SHORTAGE & DRINKING WATER SUPPLY
  // =========================================================================
  if (intents.isWater) {
    const pendingWater = complaints.filter(c => c.status === 'Pending').length;
    const inProgressWater = complaints.filter(c => c.status === 'In Progress').length;

    if (isTe) {
      problemSummary = hasMatchingComplaints
        ? `${districtLabel} పరిధిలోని తాగునీటి సరఫరా వ్యవస్థలో ${complaints.length} నమోదైన ఫిర్యాదుల విశ్లేషణ (${pendingWater} పెండింగ్, ${inProgressWater} పురోగతిలో) పైప్‌లైన్ లీకేజీలు, బోర్వెల్ మోటారు వైఫల్యాలు లేదా తీవ్ర సరఫరా అంతరాయాలు ఉన్నట్లు ధృవీకరిస్తోంది.`
        : `${districtLabel} పరిధిలోని తాగునీటి సరఫరా సమస్యల సాధారణ అంచనా. ప్రస్తుతం ఈ ఫిల్టర్‌లో నేరుగా ఫిర్యాదులు లేకపోయినా, భూగర్భ జలాలు తగ్గడం, పైప్‌లైన్ పగుళ్లు లేదా పంపింగ్ వైఫల్యాలు గ్రామీణ నీటి ఎద్దడికి ప్రధాన కారణాలు.`;

      possibleCauses.push(
        {
          cause: hasMatchingComplaints
            ? `గ్రామాల్లో కుళాయిల్లో నీరు రాకపోవడం మరియు సరఫరా ఆగిపోవడం: ${complaints.map(c => c.location).slice(0, 3).join('; ')}.`
            : 'వేసవిలో అధిక వినియోగం మరియు భూగర్భ జలమట్టం పడిపోవడం.',
          isFact: hasMatchingComplaints,
          badge: hasMatchingComplaints ? 'డేటాబేస్ వాస్తవం' : 'సాంకేతిక అంచనా',
          explanation: hasMatchingComplaints ? 'MongoDB ఫిర్యాదుల వివరాల ద్వారా ధృవీకరించబడింది.' : 'ఆంధ్రప్రదేశ్ గ్రామీణ ప్రాంతాల్లో సాధారణ కారణం.'
        },
        {
          cause: 'ప్రధాన పంపిణీ పైప్‌లైన్లలో అంతర్గత పగుళ్లు మరియు పీడనం తగ్గడం.',
          isFact: false,
          badge: 'ఇంజనీరింగ్ అంచనా',
          explanation: 'గ్రామీణ పంపిణీ నెట్‌వర్క్‌లలో సాధారణంగా కనిపించే భౌతిక వైఫల్యం.'
        },
        {
          cause: 'బోర్వెల్ సబ్‌మెర్సిబుల్ పంప్ మోటార్ కాలిపోవడం లేదా విద్యుత్ వోల్టేజ్ హెచ్చుతగ్గులు.',
          isFact: false,
          badge: 'సాంకేతిక అంచనా',
          explanation: 'నీటి ఎత్తిపోతల యంత్రాలలో సంభవించే సాంకేతిక అంతరాయం.'
        }
      );

      recommendedSolution = '1) జీపీఎస్ ట్రాకింగ్ ఉన్న అత్యవసర తాగునీటి ట్యాంకర్లను (కనీసం రోజుకు తలసరి 40 లీటర్లు) తక్షణమే ప్రభావిత ప్రాంతాలకు పంపడం. 2) ప్రధాన పైప్‌లైన్ వెంట లీకేజీలను గుర్తించి 24-48 గంటల్లో బాగుచేయడం. 3) బోర్వెల్ మోటార్లను రివైండింగ్ చేయడం లేదా కొత్త ప్యానెల్ బిగించడం. 4) జల్ జీవన్ మిషన్ ద్వారా శాశ్వత తాగునీటి కుళాయి కనెక్షన్లు కల్పించడం.';
      priorityLevel = { level: 'అధికం', reason: 'తాగునీటి సరఫరా ప్రాథమిక జీవనాధారం మరియు ప్రజా ఆరోగ్య అత్యవసర పరిస్థితి.' };
      recommendedDepartment = { name: 'గ్రామీణ నీటి సరఫరా & పారిశుధ్య శాఖ (RWSS) / జల వనరుల శాఖ, AP', role: 'గ్రామ ఓవర్‌హెడ్ ట్యాంకులు, పంపిణీ పైప్‌లైన్లు మరియు ట్యాంకర్ల సరఫరా పర్యవేక్షణ.' };
      actionPlan = {
        immediate: '6-12 గంటల్లోపు ప్రభావిత ప్రాంతాలకు సురక్షిత తాగునీటి ట్యాంకర్లను పంపడం మరియు క్లోరినేషన్ పరీక్ష చేయడం.',
        shortTerm: 'పైప్‌లైన్ లీకేజీలను 48 గంటల్లో బాగుచేయడం మరియు బోర్వెల్ పంప్ మోటార్లను సరిచేయడం.',
        afterward: 'గ్రామ సర్వీస్ రిజర్వాయర్లకు ఆటోమేటెడ్ సెన్సార్లు బిగించి ప్రతి ఇంటికీ నిరంతర కుళాయి కనెక్షన్ అందించడం.'
      };
      requiredResources = ['జీపీఎస్ ట్రాక్డ్ తాగునీటి ట్యాంకర్లు', 'సబ్‌మెర్సిబుల్ పంప్ రివైండింగ్ కిట్', 'HDPE పైప్ కప్లర్లు', 'క్లోరిన్ పరీక్ష కిట్', 'RWSS సహాయక ఇంజనీర్ తనిఖీ బృందం'];
      expectedOutcome = { outcome: 'అన్ని నివాసిత గృహాలకు నిర్దేశిత సమయాల్లో 100% రక్షిత తాగునీరు పునరుద్ధరణ.', metrics: 'డేటాబేస్‌లో జీరో పెండింగ్ నీటి ఫిర్యాదులు; తలసరి రోజుకు కనీసం 40-55 లీటర్ల సరఫరా.', verification: 'గ్రామ సచివాలయ ధృవీకరణ నివేదిక మరియు నీటి నాణ్యత ల్యాబ్ సర్టిఫికెట్.' };
    } else if (isHi) {
      problemSummary = hasMatchingComplaints
        ? `${districtLabel} में दर्ज ${complaints.length} पेयजल शिकायतों के विश्लेषण (${pendingWater} लंबित, ${inProgressWater} प्रगति पर) से पाइपलाइन लीकेज, बोरवेल मोटर खराबी अथवा कई दिनों से जलापूर्ति में गंभीर व्यवधान की पुष्टि होती है।`
        : `${districtLabel} में पेयजल संकट का सामान्य मूल्यांकन। हालांकि इस फ़िल्टर में अभी 0 शिकायतें हैं, लेकिन भूजल स्तर में गिरावट और पाइपलाइन लीकेज ग्रामीण क्षेत्रों में पानी की कमी के मुख्य कारण हैं।`;

      possibleCauses.push(
        {
          cause: hasMatchingComplaints
            ? `नलों में पानी न आना और जलापूर्ति बंद होना: ${complaints.map(c => c.location).slice(0, 3).join('; ')}.`
            : 'गर्मी के मौसम में भूजल स्तर में अत्यधिक गिरावट।',
          isFact: hasMatchingComplaints,
          badge: hasMatchingComplaints ? 'डेटाबेस तथ्य' : 'तकनीकी अनुमान',
          explanation: hasMatchingComplaints ? 'MongoDB शिकायत विवरण द्वारा प्रत्यक्ष रूप से सत्यापित।' : 'आंध्र प्रदेश के ग्रामीण इलाकों में सामान्य कारक।'
        },
        {
          cause: 'मुख्य वितरण पाइपलाइन में लीकेज जिसके कारण अंतिम छोर तक दबाव कम हो जाता है।',
          isFact: false,
          badge: 'इंजीनियरिंग अनुमान',
          explanation: 'ग्रामीण पाइपलाइन नेटवर्क में सामान्य विफलता।'
        },
        {
          cause: 'बोरवेल सबमर्सिबल पंप मोटर का जलना अथवा विद्युत वोल्टेज में उतार-चढ़ाव।',
          isFact: false,
          badge: 'तकनीकी अनुमान',
          explanation: 'ग्रामीण जल निष्कर्षण बुनियादी ढांचे में देखी जाने वाली तकनीकी खराबी।'
        }
      );

      recommendedSolution = '1) प्रभावित बस्तियों में जीपीएस-सक्षम आपातकालीन पेयजल टैंकरों की तत्काल तैनाती (न्यूनतम 40 एलपीसीडी)। 2) मुख्य पाइपलाइन के रिसाव का 24-48 घंटों में मरम्मत। 3) बोरवेल मोटरों का त्वरित सुधार। 4) जल जीवन मिशन के तहत स्थायी नल कनेक्शन।';
      priorityLevel = { level: 'उच्च', reason: 'पेयजल एक मौलिक जीवन आवश्यकता है और जल संकट से जनस्वास्थ्य जोखिम बढ़ता है।' };
      recommendedDepartment = { name: 'ग्रामीण जल आपूर्ति एवं स्वच्छता विभाग (RWSS) / जल संसाधन विभाग, AP', role: 'ओवरहेड जलाशयों, पाइपलाइन वितरण और आपातकालीन टैंकरों का प्रबंधन।' };
      actionPlan = {
        immediate: '6-12 घंटों में सुरक्षित पेयजल टैंकर भेजना और क्लोरीन स्तर की जांच करना।',
        shortTerm: 'पाइपलाइन लीकेज की मरम्मत और बोरवेल मोटर को 48 घंटों में ठीक करना।',
        afterward: 'जलाशयों पर स्वचालित सेंसर लगाना और सभी घरों में स्थायी नल कनेक्शन जोड़ना।'
      };
      requiredResources = ['जीपीएस-ट्रैक्ड पेयजल टैंकर', 'सबमर्सिबल पंप मरम्मत किट', 'एचडीपीई पाइप कपलर', 'क्लोरीन परीक्षण किट', 'आरडब्ल्यूएसएस सहायक अभियंता टीम'];
      expectedOutcome = { outcome: 'सभी प्रभावित परिवारों को निर्धारित समय पर 100% सुरक्षित पेयजल आपूर्ति की बहाली।', metrics: 'डेटाबेस में शून्य लंबित शिकायतें; प्रति व्यक्ति प्रतिदिन न्यूनतम 40-55 लीटर आपूर्ति।', verification: 'ग्राम सचिवालय सत्यापन रिपोर्ट एवं प्रयोगशाला जल गुणवत्ता प्रमाणपत्र।' };
    } else {
      // English
      problemSummary = hasMatchingComplaints
        ? `Analysis of ${complaints.length} registered drinking water grievance(s) in ${districtLabel} (${pendingWater} Pending, ${inProgressWater} In Progress) confirms critical disruptions in potable piped water distribution, borewell pumping failure, or supply intermittency lasting up to several days.`
        : `General assessment for drinking water challenges in ${districtLabel}. Although the database currently logs 0 active water grievances for this specific filter, rural water scarcity typically originates from depletion of summer groundwater tables, pipeline distribution ruptures, or pump machinery failure.`;

      possibleCauses.push(
        {
          cause: hasMatchingComplaints
            ? `Grievance records verify dry tap flow and intermittent feeder supply in locations including: ${complaints.map(c => c.location).slice(0, 3).join('; ')}.`
            : 'Groundwater table depletion during peak withdrawal cycles.',
          isFact: hasMatchingComplaints,
          badge: hasMatchingComplaints ? 'Database Fact' : 'Technical Assumption',
          explanation: hasMatchingComplaints ? 'Directly substantiated by verified citizen complaint descriptions in MongoDB.' : 'Plausible hydrogeological factor for Andhra Pradesh rural belts.'
        },
        {
          cause: 'Rupture in distribution trunk lines or sub-surface leakages causing pressure drop at tail-end habitation taps.',
          isFact: false,
          badge: 'Engineering Assumption',
          explanation: 'Common physical distribution failure mode in rural distribution networks.'
        },
        {
          cause: 'Borewell submersible pump motor coil burnout or electrical voltage fluctuations.',
          isFact: false,
          badge: 'Technical Assumption',
          explanation: 'Typical mechanical interruption observed in rural water extraction infrastructure.'
        }
      );

      recommendedSolution = 'Execute immediate multi-pronged mitigation: 1) Deploy GPS-tracked emergency municipal potable water tankers (minimum 40 LPCD per capita) to affected habitations. 2) Conduct step-drawdown acoustic leak detection and repair along the main transmission pipeline. 3) Inspect, service, or rewind borewell pump motors. 4) Integrate long-term functional household tap connections (FHTC) under the Jal Jeevan Mission.';
      priorityLevel = { level: 'High', reason: pendingWater > 0 ? `High priority: ${pendingWater} citizen water complaint(s) remain unresolved in the database. Potable water is a fundamental survival necessity with immediate public health risks.` : 'High priority: Piped water disruptions directly threaten public health and hygiene in rural habitations.' };
      recommendedDepartment = { name: 'Rural Water Supply & Sanitation (RWSS) / Water Resources Department, AP', role: 'Responsible for village overhead reservoirs (OHSR), distribution lines, bulk tankers, and Jal Jeevan Mission implementations.' };
      actionPlan = {
        immediate: 'Dispatch emergency water tankers to affected habitations within 6-12 hours; test chlorination levels at community distribution points.',
        shortTerm: 'Conduct pipeline pressure audit, repair ruptured pipe sections within 48-72 hours, and replace damaged submersible motor starter panels.',
        afterward: 'Connect unserved habitations to the multi-village regional piped water scheme and install automated IoT telemetry sensors on overhead service reservoirs.'
      };
      requiredResources = ['GPS-tracked Potable Water Tankers (5,000L - 10,000L capacity)', 'Submersible pump rewinding and electrical replacement starter kit', 'High-Density Polyethylene (HDPE) / GI pipe couplers & repair sleeves', 'Chlorine testing kit (residual chlorine target: 0.2 - 0.5 ppm)', 'RWSS Assistant Executive Engineer (AEE) on-site inspection team'];
      expectedOutcome = { outcome: '100% restoration of scheduled potable water supply to all dependent households in the targeted habitations.', metrics: 'Zero pending water grievances in database; minimum 40-55 liters per capita per day (LPCD) delivered at adequate terminal pressure.', verification: 'Grama Sachivalayam digital verification report and geo-tagged water quality sample lab certificate.' };
    }
  }

  // =========================================================================
  // Case B: URGENT COMPLAINTS
  // =========================================================================
  else if (intents.isUrgent) {
    const pendingList = complaints.filter(c => c.status === 'Pending');

    if (isTe) {
      problemSummary = `ప్రాధాన్యతా విశ్లేషణ ప్రకారం ప్రాజెక్ట్ డేటాబేస్‌లో మొత్తం ${stats.pendingComplaints} పెండింగ్ ఫిర్యాదులు ఉన్నాయి (${stats.inProgressComplaints} ప్రస్తుతం పరిశీలనలో ఉన్నాయి). తాగునీరు, విద్యుత్ మరియు రహదారి భద్రత వంటి అత్యవసర రంగాలలోని సమస్యలను తక్షణమే పరిష్కరించకపోతే ప్రజా రక్షణకు ముప్పు వాటిల్లే అవకాశం ఉంది.`;
      possibleCauses.push(
        {
          cause: `${pendingList.length} ఫిర్యాదులు ఇంకా ఫీల్డ్ అధికారుల చర్యల కోసం ఎదురుచూస్తున్నాయి: ${pendingList.map(c => `${c.complaintId} (${c.district})`).slice(0, 3).join(', ') || 'పెండింగ్ ఫిర్యాదులు కనుగొనబడలేదు'}.`,
          isFact: pendingList.length > 0,
          badge: pendingList.length > 0 ? 'డేటాబేస్ వాస్తవం' : 'డేటాబేస్ స్థితి',
          explanation: 'ప్రత్యక్ష MongoDB ఫిర్యాదుల స్థితి సూచికల నుండి సేకరించబడింది.'
        },
        {
          cause: 'పంచాయతీ రాజ్, ఆర్ అండ్ బి మరియు విద్యుత్ శాఖల మధ్య అంతర్గత సమన్వయ ఆలస్యం.',
          isFact: false,
          badge: 'పరిపాలనా అంచనా',
          explanation: 'శాఖల సరిహద్దులు కలిసే పౌర సమస్యలలో పరిష్కారానికి సాధారణంగా సమయం పడుతుంది.'
        }
      );
      recommendedSolution = '1) మండల స్థాయిలో తహశీల్దార్/MPDO నేతృత్వంలో వీక్లీ టాస్క్‌ఫోర్స్ ఏర్పాటు. 2) తాగునీరు మరియు విద్యుత్ అత్యవసర ఫిర్యాదులకు 48 గంటల SLA గడువు విధించడం. 3) పరిష్కారానికి ముందు/తరువాత జియో-ట్యాగ్డ్ ఫోటోలను తప్పనిసరి చేయడం.';
      priorityLevel = { level: 'అధికం', reason: `అధిక ప్రాధాన్యత: ${stats.pendingComplaints} పౌర ఫిర్యాదులు ప్రారంభ చర్య కోసం వేచి ఉన్నాయి.` };
      recommendedDepartment = { name: 'జిల్లా కలెక్టరేట్ / ప్రజా ఫిర్యాదుల పరిష్కార విభాగం & సంబంధిత లైన్ శాఖలు', role: 'శాఖల SLA పర్యవేక్షణ మరియు సత్వర బడ్జెట్ ఆమోదాలు.' };
      actionPlan = {
        immediate: '72 గంటలకు పైగా పెండింగ్‌లో ఉన్న ఫిర్యాదులపై రెడ్-అలర్ట్ జారీ చేసి నేడే నోడల్ అధికారులను కేటాయించడం.',
        shortTerm: 'తాగునీరు మరియు రహదారి భద్రతా టిక్కెట్లను 5 పనిదినాల్లో పరిష్కరించడానికి ప్రత్యేక బృందాలను పంపడం.',
        afterward: 'SLA గడువు దాటినప్పుడు జిల్లా ఉన్నతాధికారులకు ఆటోమేటిక్ ఎస్కలేషన్ సందేశాలు పంపే వ్యవస్థను అమలు చేయడం.'
      };
      requiredResources = ['మండల స్థాయి ఫిర్యాదుల ట్రాకింగ్ రిజిస్టర్', 'జియో-ట్యాగ్డ్ మొబైల్ ధృవీకరణ యాప్', 'గ్రామ పంచాయతీ అత్యవసర మరమ్మతు నిధులు'];
      expectedOutcome = { outcome: '10 రోజుల్లో మొత్తం పెండింగ్ ఫిర్యాదులను 80% పైగా తగ్గించడం.', metrics: 'సగటు పరిష్కార సమయం 7 రోజుల నుండి 48 గంటల లోపుకు కుదించడం.', verification: 'పౌరుడి సంతృప్తి ధృవీకరణ మరియు గ్రామ సచివాలయ సర్టిఫికెట్.' };
    } else if (isHi) {
      problemSummary = `प्राथमिकता विश्लेषण के अनुसार प्रोजेक्ट डेटाबेस में कुल ${stats.pendingComplaints} शिकायतें लंबित हैं (${stats.inProgressComplaints} वर्तमान में प्रगति पर हैं)। पेयजल, बिजली और सड़क सुरक्षा जैसे महत्वपूर्ण क्षेत्रों में अनसुलझी शिकायतों से जनसुरक्षा को खतरा हो सकता है।`;
      possibleCauses.push(
        {
          cause: `${pendingList.length} शिकायतों पर अभी तक विभागीय कार्रवाई शुरू नहीं हुई है: ${pendingList.map(c => `${c.complaintId} (${c.district})`).slice(0, 3).join(', ') || 'कोई लंबित शिकायत नहीं मिली'}।`,
          isFact: pendingList.length > 0,
          badge: pendingList.length > 0 ? 'डेटाबेस तथ्य' : 'डेटाबेस स्थिति',
          explanation: 'सीधे लाइव MongoDB शिकायत स्थिति से निकाला गया।'
        },
        {
          cause: 'विभिन्न विभागों के बीच अंतर-विभागीय समन्वय में देरी।',
          isFact: false,
          badge: 'प्रशासनिक अनुमान',
          explanation: 'विभागों के क्षेत्राधिकार के टकराव से समाधान में समय लगता है।'
        }
      );
      recommendedSolution = '1) मंडल स्तर पर त्वरित शिकायत निवारण टास्कफोर्स का गठन। 2) आवश्यक पेयजल व बिजली समस्याओं पर 48 घंटे का सख्त समय-सीमा (SLA) लागू करना। 3) समाधान के पहले और बाद की भू-टैग की गई तस्वीरों का अनिवार्य सत्यापन।';
      priorityLevel = { level: 'उच्च', reason: `उच्च प्राथमिकता: ${stats.pendingComplaints} जन शिकायतें त्वरित कार्रवाई की प्रतीक्षा में हैं।` };
      recommendedDepartment = { name: 'जिला कलेक्ट्रेट / जन शिकायत निवारण प्रकोष्ठ एवं संबंधित विभाग', role: 'समय-सीमा की निगरानी और अधिकारियों की जवाबदेही तय करना।' };
      actionPlan = {
        immediate: '72 घंटे से अधिक पुरानी शिकायतों पर रेड-अलर्ट जारी करना और आज ही नोडल अधिकारी नियुक्त करना।',
        shortTerm: '5 कार्य दिवसों में पेयजल एवं सड़क सुरक्षा मामलों के समाधान के लिए विशेष फील्ड टीमें तैनात करना।',
        afterward: 'समय-सीमा पार करने पर वरिष्ठ अधिकारियों को स्वचालित एसएमएस चेतावनी प्रणाली लागू करना।'
      };
      requiredResources = ['मंडल स्तर शिकायत ट्रैकिंग रोस्टर', 'भू-टैग मोबाइल कैमरा ऐप', 'ग्राम पंचायत आपातकालीन मरम्मत कोष'];
      expectedOutcome = { outcome: '10 कार्य दिवसों में कुल लंबित शिकायतों में 80% से अधिक की कमी।', metrics: 'औसत समाधान समय 7 दिन से घटाकर 48 घंटे से कम करना।', verification: 'नागरिक संतुष्टि पुष्टि और ग्राम सचिवालय प्रमाणपत्र।' };
    } else {
      // English
      problemSummary = `Grievance triage indicates ${stats.pendingComplaints} total pending complaint(s) across the project database (${stats.inProgressComplaints} currently in progress). Unresolved grievances in critical sectors like Water Supply, Electricity, and Road Safety pose elevated risks of civic escalation or public hazards if left unaddressed.`;
      possibleCauses.push(
        {
          cause: `${pendingList.length} grievances in current query queue have not received departmental field mobilization: ${pendingList.map(c => `${c.complaintId} (${c.category} in ${c.district})`).slice(0, 3).join(', ') || 'No pending complaints found'}.`,
          isFact: pendingList.length > 0,
          badge: pendingList.length > 0 ? 'Database Fact' : 'Database Status',
          explanation: 'Extracted directly from live MongoDB complaint status indices.'
        },
        {
          cause: 'Inter-departmental jurisdiction delays between Panchayat Raj, R&B, and APSPDCL.',
          isFact: false,
          badge: 'Administrative Assumption',
          explanation: 'Frequently accounts for extended pendency when civic issues overlap departmental boundaries.'
        }
      );
      recommendedSolution = 'Institute an immediate fast-track redressal protocol: 1) Convene a weekly Mandal-level Grievance Task Force headed by the MPDO/Tahsildar. 2) Enforce strict 48-hour SLAs on critical water, electricity, and pothole complaints. 3) Mandate that field officers upload geo-tagged before/after photos and resolution notes before closing tickets in the platform.';
      priorityLevel = { level: 'High', reason: `High priority: ${stats.pendingComplaints} citizen grievance(s) are awaiting initial field action. Expeditious resolution directly enhances rural governance trust and public safety.` };
      recommendedDepartment = { name: 'District Collectorate / Joint Collector (Grievance Redressal Cell) & Respective Line Departments', role: 'Supervises inter-departmental SLA compliance, fast-track budget sanctions, and officer accountability.' };
      actionPlan = {
        immediate: 'Issue red-alert status notices for all complaints pending over 72 hours; assign designated nodal officers for each open ticket today.',
        shortTerm: 'Deploy specialized field crews to clear pending water and road safety tickets within 5 working days.',
        afterward: 'Implement automated escalation notifications via SMS/email to District Heads when tickets exceed their SLA threshold.'
      };
      requiredResources = ['Mandal-level grievance tracking roster', 'Geo-tagged mobile camera app for field resolution verification', 'Contingency emergency repair budget allocation (Gram Panchayat untied funds)'];
      expectedOutcome = { outcome: 'Reduction of total pending complaints by over 80% within 10 operational days.', metrics: 'Average grievance resolution turnaround reduced from >7 days to under 48 hours for critical categories.', verification: 'Citizen OTP confirmation and signed Grama Sachivalayam resolution certificate.' };
    }
  }

  // =========================================================================
  // Case C: ROADS & POTHOLES
  // =========================================================================
  else if (intents.isRoad) {
    const roadComplaints = complaints.filter(c => c.category === 'Road Problems');

    if (isTe) {
      problemSummary = hasMatchingComplaints
        ? `${districtLabel} పరిధిలోని రహదారులకు సంబంధించి ${roadComplaints.length} ఫిర్యాదులు నమోదయ్యాయి. పాఠశాలలు మరియు ప్రధాన రహదారులపై తీవ్రమైన గుంతల కారణంగా రాకపోకలకు తీవ్ర అసౌకర్యం మరియు ప్రమాదాల ముప్పు ఉన్నట్లు తెలుస్తోంది.`
        : `${districtLabel} లోని గ్రామీణ రహదారుల క్షీణతపై అంచనా. ప్రస్తుతం ఈ ఫిల్టర్‌లో ఫిర్యాదులు లేకపోయినా, వర్షాకాలంలో నీటి నిల్వ, సైడ్ డ్రెయిన్ల లోపం మరియు భారీ వ్యవసాయ ట్రాక్టర్ల రాకపోకల వల్ల గ్రామీణ రోడ్లు దెబ్బతింటాయి.`;

      possibleCauses.push(
        {
          cause: hasMatchingComplaints
            ? `ప్రధాన ప్రజా పాయింట్ల వద్ద ప్రమాదకర గుంతలు: ${roadComplaints.map(c => `${c.location} (${c.descriptionSnippet})`).slice(0, 2).join('; ')}.`
            : 'రహదారి తారు ఉపరితల కాలపరిమితి ముగియడం.',
          isFact: hasMatchingComplaints,
          badge: hasMatchingComplaints ? 'డేటాబేస్ వాస్తవం' : 'సాంకేతిక అంచనా',
          explanation: hasMatchingComplaints ? 'MongoDB ఫిర్యాదుల ద్వారా ధృవీకరించబడింది.' : 'గ్రామీణ రోడ్ల సహజ కాలపరిమితి సమస్య.'
        },
        {
          cause: 'రోడ్డు పక్కన నీరు నిలిచిపోవడం వల్ల తారు పొర ఊడిపోవడం.',
          isFact: false,
          badge: 'ఇంజనీరింగ్ అంచనా',
          explanation: 'వర్షాకాలంలో రోడ్లు పాడవడానికి ప్రధాన కారణం.'
        }
      );
      recommendedSolution = '1) పాఠశాలలు మరియు ప్రమాదకర మలుపుల వద్ద ఉన్న గుంతలను 48 గంటల్లో కోల్డ్-మిక్స్ తారుతో పూడ్చడం. 2) రోడ్డు పక్కన నీరు నిల్వ ఉండకుండా సైడ్ డ్రెయిన్లను శుభ్రం చేయడం. 3) గ్రామీణ రహదారుల అభివృద్ధి నిధుల కింద సమగ్ర తారు రోడ్డు నిర్మాణ ప్రతిపాదనలు సిద్ధం చేయడం.';
      priorityLevel = { level: 'అధికం', reason: 'పాఠశాల విద్యార్థులు, బస్సులు మరియు అంబులెన్స్ రాకపోకలకు రహదారి గుంతలు తీవ్ర ముప్పు కలిగిస్తాయి.' };
      recommendedDepartment = { name: 'పంచాయతీ రాజ్ ఇంజనీరింగ్ విభాగం (PRED) / రోడ్లు & భవనాల శాఖ (R&B)', role: 'గ్రామీణ అనుసంధాన రోడ్లు, గుంతల మరమ్మతులు మరియు వంతెనల నిర్మాణం.' };
      actionPlan = {
        immediate: 'ప్రమాద సూచిక బోర్డులను ఏర్పాటు చేసి 24-48 గంటల్లో గుంతలను కోల్డ్-మిక్స్ తారుతో పూడ్చడం.',
        shortTerm: 'రోడ్డు పక్కన మురుగు కాలువలను నిర్మించి నీటి నిల్వ లేకుండా చూడడం.',
        afterward: 'గ్రామీణ రహదారుల వార్షిక నిర్వహణ కింద 20mm తారు కార్పెట్ వేయడం.'
      };
      requiredResources = ['కోల్డ్-మిక్స్ తారు ప్యాచ్ బ్యాగులు', 'మినీ వైబ్రేటరీ రోలర్', 'ప్రమాద హెచ్చరిక కోన్లు', 'పంచాయతీ రాజ్ ఏఈ తనిఖీ బృందం'];
      expectedOutcome = { outcome: 'సురక్షితమైన, గుంతలు లేని రహదారి ఉపరితలం పునరుద్ధరణ.', metrics: 'రహదారి ప్రమాదాల సంఖ్య సున్నాకి తగ్గడం; 5 రోజుల్లో గుంతలన్నింటినీ 100% పూడ్చడం.', verification: 'జియో-ట్యాగ్డ్ ఫోటోల అప్‌లోడ్ మరియు గ్రామ సచివాలయ ధృవీకరణ.' };
    } else if (isHi) {
      problemSummary = hasMatchingComplaints
        ? `${districtLabel} में सड़कों से संबंधित ${roadComplaints.length} शिकायतें दर्ज हैं। स्कूलों और मुख्य मार्गों के पास खतरनाक गड्ढों के कारण दुर्घटनाओं का खतरा बढ़ गया है।`
        : `${districtLabel} में ग्रामीण सड़कों की स्थिति का मूल्यांकन। जलभराव और भारी कृषि वाहनों के कारण ग्रामीण सड़कें क्षतिग्रस्त हो जाती हैं।`;

      possibleCauses.push(
        {
          cause: hasMatchingComplaints
            ? `सार्वजनिक स्थानों पर खतरनाक गड्ढे: ${roadComplaints.map(c => `${c.location} (${c.descriptionSnippet})`).slice(0, 2).join('; ')}।`
            : 'सड़क की सतह का सामान्य घिसाव और जीवनकाल समाप्त होना।',
          isFact: hasMatchingComplaints,
          badge: hasMatchingComplaints ? 'डेटाबेस तथ्य' : 'तकनीकी अनुमान',
          explanation: hasMatchingComplaints ? 'डेटाबेस में दर्ज शिकायतों द्वारा पुष्ट।' : 'ग्रामीण सड़कों का सामान्य कारक।'
        },
        {
          cause: 'सड़क किनारे जलभराव के कारण डामर का उखड़ना।',
          isFact: false,
          badge: 'इंजीनियरिंग अनुमान',
          explanation: 'बरसात में सड़क क्षति का मुख्य इंजीनियरिंग कारण।'
        }
      );
      recommendedSolution = '1) स्कूलों और दुर्घटना संभावित मोड़ों पर 48 घंटों में कोल्ड-मिक्स डामर पैचिंग। 2) सड़क किनारे नालियों की सफाई कर जलभराव रोकना। 3) ग्रामीण सड़क वार्षिक योजना के तहत नए डामरीकरण का प्रस्ताव।';
      priorityLevel = { level: 'उच्च', reason: 'स्कूल बसों और एम्बुलेंस के आवागमन हेतु सड़क सुरक्षा सर्वोच्च प्राथमिकता है।' };
      recommendedDepartment = { name: 'पंचायत राज इंजीनियरिंग विभाग (PRED) / सड़कें एवं भवन विभाग (R&B)', role: 'ग्रामीण संपर्क सड़कें, गड्ढों की मरम्मत और पुलिया निर्माण।' };
      actionPlan = {
        immediate: 'चेतावनी संकेतक लगाना और 24-48 घंटों में गड्ढों में कोल्ड-मिक्स डामर भरना।',
        shortTerm: 'सड़क किनारे पानी की निकासी हेतु नालियों का निर्माण करना।',
        afterward: 'ग्रामीण सड़क योजना के तहत पूर्ण 20 मिमी डामर कारपेटिंग करना।'
      };
      requiredResources = ['कोल्ड-मिक्स डामर पैच बैग', 'मिनी वाइब्रेटरी रोड रोलर', 'सुरक्षा चेतावनी शंकु', 'पीआर सहायक अभियंता टीम'];
      expectedOutcome = { outcome: 'चिकनी और गड्ढा-मुक्त सड़क सतह जिससे सुरक्षित आवागमन सुनिश्चित हो सके।', metrics: 'सड़क दुर्घटनाओं में कमी; 5 दिनों में गड्ढों का 100% निवारण।', verification: 'भू-टैग की गई तस्वीरें और ग्राम सचिवालय स्वीकृति रिपोर्ट।' };
    } else {
      // English
      problemSummary = hasMatchingComplaints
        ? `Database records show ${roadComplaints.length} road infrastructure complaint(s) in ${districtLabel}. Specific reported conditions include severe pothole clusters near schools and main village thoroughfares, leading to transit hazards and heightened accident risks.`
        : `Assessment of rural road degradation in ${districtLabel}. While currently zero road complaints match this exact filter, rural roadways across Andhra Pradesh frequently suffer from monsoon erosion, lack of side drainage, and heavy agricultural tractor axle loads.`;
      possibleCauses.push(
        {
          cause: hasMatchingComplaints
            ? `Grievance logs record hazardous potholes near key public points: ${roadComplaints.map(c => `${c.location} (${c.descriptionSnippet})`).slice(0, 2).join('; ')}.`
            : 'Normal wear-and-tear and expiry of bitumen surface design lifespan.',
          isFact: hasMatchingComplaints,
          badge: hasMatchingComplaints ? 'Database Fact' : 'Technical Assumption',
          explanation: hasMatchingComplaints ? 'Confirmed by verified complaint descriptions in MongoDB.' : 'Plausible lifecycle factor for rural road stretches.'
        },
        {
          cause: 'Water stagnation and lack of roadside stormwater drains, which strips bitumen from underlying aggregates.',
          isFact: false,
          badge: 'Engineering Assumption',
          explanation: 'Primary engineering cause of premature pavement failure in rural monsoon conditions.'
        }
      );
      recommendedSolution = 'Execute two-phase roadway rehabilitation: 1) Immediate rapid cold-mix patching of hazardous pothole clusters near schools and accident-prone bends within 48 hours. 2) Re-grade side berms, desilt earthen ditches, and construct reinforced concrete side drains to eliminate water stagnation. 3) Submit detailed project estimates under PMGSY or State R&B grants.';
      priorityLevel = { level: 'High', reason: 'High priority: Potholes on main village thoroughfares and school zones directly threaten passenger safety, school buses, and emergency ambulance access.' };
      recommendedDepartment = { name: 'Panchayat Raj Engineering Department (PRED) / Roads & Buildings (R&B)', role: 'Responsible for rural connectivity, village approach roads, pothole repairs, and culvert construction.' };
      actionPlan = {
        immediate: 'Erect reflective warning signage and apply cold-mix asphalt or stone metal patching to deep potholes within 24-48 hours.',
        shortTerm: 'Excavate and square-cut edges, compact dense bituminous macadam with a vibratory roller, and clear choked culvert openings.',
        afterward: 'Construct pucca concrete side drains with longitudinal slope and apply a 20mm premix carpet overlay under rural road annual maintenance plans.'
      };
      requiredResources = ['Bituminous cold-mix patch bags / Dense Bituminous Macadam (DBM)', 'Mini vibratory road roller or plate compactor', 'Reflective hazard warning cones and barricades', 'Panchayat Raj Assistant Engineer (AE) road inspection crew'];
      expectedOutcome = { outcome: 'Smooth, pothole-free riding surface ensuring safe passage for school children, two-wheelers, and agricultural logistics.', metrics: 'Zero road accident incidents reported; 100% elimination of identified pothole clusters within 5 days.', verification: 'Geo-tagged before and after road completion photos uploaded to the platform dashboard.' };
    }
  }

  // =========================================================================
  // Case D: SANITATION & DRAINAGE
  // =========================================================================
  else if (intents.isSanitation) {
    if (isTe) {
      problemSummary = `గ్రామీణ పారిశుధ్యం మరియు మురుగునీటి నిర్వహణపై విశ్లేషణ. మురుగు కాలువల్లో పూడిక పేరుకుపోవడం, కాలువలు పొంగిపొర్లడం మరియు బహిరంగ చెత్త నిల్వల వల్ల దుర్వాసన మరియు దోమల వ్యాప్తి పెరుగుతోంది.`;
      possibleCauses.push(
        {
          cause: 'మురుగు కాలువల్లో ప్లాస్టిక్ వ్యర్థాలు మరియు పూడిక పేరుకుపోవడం వల్ల నీరు నిలిచిపోవడం.',
          isFact: false,
          badge: 'సాంకేతిక అంచనా',
          explanation: 'ఆంధ్రప్రదేశ్ గ్రామీణ ప్రాంతాల్లో మురుగు నిల్వకు ప్రధాన కారణం.'
        },
        {
          cause: 'క్లీన్ ఆంధ్రప్రదేశ్ (CLAP) చెత్త సేకరణ వాహనాల రాక క్రమరహితంగా ఉండడం.',
          isFact: false,
          badge: 'కార్యాచరణ అంచనా',
          explanation: 'దీనివల్ల ఖాళీ స్థలాలలో చెత్త పేరుకుపోతుంది.'
        }
      );
      recommendedSolution = '1) ప్రత్యేక పారిశుధ్య కార్మికుల ద్వారా మురుగు కాలువలను తక్షణమే శుభ్రం చేసి బ్లీచింగ్ పౌడర్ చల్లడం. 2) దోమల నివారణకు టెమిఫాస్ స్ప్రే చేయడం. 3) గ్రామాల్లో తడి మరియు పొడి చెత్తను రోజూ సేకరించే ఈ-రిక్షా విధానాన్ని బలోపేతం చేయడం.';
      priorityLevel = { level: 'అధికం', reason: 'మురుగు నిల్వ వల్ల డెంగ్యూ, మలేరియా వంటి అంటువ్యాధులు వ్యాపించే ప్రమాదం ఉంది.' };
      recommendedDepartment = { name: 'స్వచ్ఛ ఆంధ్ర కార్పొరేషన్ / పంచాయతీ రాజ్ & గ్రామీణాభివృద్ధి శాఖ', role: 'గ్రామ పారిశుధ్యం, ఘన మరియు ద్రవ వ్యర్థాల నిర్వహణ పర్యవేక్షణ.' };
      actionPlan = {
        immediate: '24 గంటల్లోగా మురుగు కాలువల అడ్డంకులను తొలగించి రోడ్లపై నిలిచిన నీటిని తొలగించడం.',
        shortTerm: 'విరిగిన కాలువ శ్లాబులను మార్చడం మరియు చెత్త సేకరణ డబ్బాలను ఏర్పాటు చేయడం.',
        afterward: 'భూగర్భ ఇంకుడు గుంతలు మరియు పక్కా మురుగునీటి శుద్ధి కేంద్రాన్ని నిర్మించడం.'
      };
      requiredResources = ['డ్రెయిన్ క్లీనింగ్ జెట్టింగ్ యంత్రాలు', 'బ్లీచింగ్ పౌడర్ & యాంటీ లార్వా రసాయనాలు (Temephos)', 'ప్రీ-కాస్ట్ కాంక్రీట్ డ్రెయిన్ కవర్లు', 'గ్రామ సచివాలయ పారిశుధ్య కార్యదర్శి'];
      expectedOutcome = { outcome: 'మురుగునీటి నిల్వలు లేని స్వచ్ఛమైన, ఆరోగ్యకరమైన గ్రామ వీధుల పునరుద్ధరణ.', metrics: 'వీధుల్లో మురుగునీటి ప్రవాహం 100% తొలగింపు; అంటువ్యాధులు లేని గ్రామం.', verification: 'గ్రామ సచివాలయ రోజువారీ పారిశుధ్య రిజిస్టర్ మరియు ఫోటో ధృవీకరణ.' };
    } else if (isHi) {
      problemSummary = `ग्रामीण स्वच्छता एवं जल निकासी स्थिति का मूल्यांकन। नालियों में गाद जमा होने और कचरे के ढेर लगने से दुर्गंध तथा मच्छरों का प्रकोप बढ़ता है।`;
      possibleCauses.push(
        {
          cause: 'प्लास्टिक कचरे और गाद के कारण खुली नालियों में पानी का बहाव रुकना।',
          isFact: false,
          badge: 'तकनीकी अनुमान',
          explanation: 'ग्रामीण क्षेत्रों में जलभराव का मुख्य कारण।'
        },
        {
          cause: 'कचरा संग्रहण वाहनों का अनियमित संचालन।',
          isFact: false,
          badge: 'परिचालन अनुमान',
          explanation: 'जिससे खुले में कचरा फेंकने की समस्या उत्पन्न होती है।'
        }
      );
      recommendedSolution = '1) सफाई कर्मचारियों द्वारा अवरुद्ध नालियों की तत्काल सफाई एवं ब्लीचिंग पाउडर का छिड़काव। 2) मच्छरों की रोकथाम हेतु टेमीफॉस का छिड़काव। 3) घर-घर से कचरा संग्रहण को नियमित करना।';
      priorityLevel = { level: 'उच्च', reason: 'गंदे पानी के जमाव से डेंगू, मलेरिया जैसी संक्रामक बीमारियों का खतरा बढ़ जाता है।' };
      recommendedDepartment = { name: 'स्वच्छ आंध्र कॉर्पोरेशन / पंचायत राज एवं ग्रामीण विकास विभाग', role: 'ठोस एवं तरल अपशिष्ट प्रबंधन और सफाई कर्मचारियों की तैनाती।' };
      actionPlan = {
        immediate: '24 घंटों के भीतर नालियों की रुकावटें दूर कर जमा पानी निकालना और कीटनाशक छिड़कना।',
        shortTerm: 'क्षतिग्रस्त नाली स्लैब बदलना और सार्वजनिक कचरा डिब्बे स्थापित करना।',
        afterward: 'सोकपिट का निर्माण और अपशिष्ट प्रसंस्करण केंद्र की स्थापना।'
      };
      requiredResources = ['नाली सफाई मशीनें', 'ब्लीचिंग पाउडर एवं कीटनाशक स्प्रे', 'कंक्रीट नाली कवर स्लैब', 'ग्राम सचिवालय स्वच्छता सचिव'];
      expectedOutcome = { outcome: 'नालियों का निर्बाध प्रवाह जिससे सड़कों पर गंदा पानी जमा न हो।', metrics: 'जलभराव का 100% उन्मूलन; संक्रामक रोगों पर प्रभावी नियंत्रण।', verification: 'ग्राम सचिवालय दैनिक निरीक्षण रजिस्टर और फ़ोटो प्रमाण।' };
    } else {
      // English
      problemSummary = `Assessment of rural sanitation and wastewater management in ${districtLabel}. Frequent sanitation breakdowns typically stem from choked open masonry drains, absence of designated solid-waste dumping sites, or irregular Gram Panchayat waste collection.`;
      possibleCauses.push(
        {
          cause: 'Siltation of open masonry drains due to storm runoff and plastic debris.',
          isFact: false,
          badge: 'Technical Assumption',
          explanation: 'Primary cause of rural drainage choke in Andhra Pradesh.'
        },
        {
          cause: 'Irregular deployment or scheduling of Clean Andhra Pradesh (CLAP) sanitation vehicles.',
          isFact: false,
          badge: 'Operational Assumption',
          explanation: 'Leads to indiscriminate dumping of municipal garbage in vacant plots.'
        }
      );
      recommendedSolution = 'Deploy a comprehensive Swachha Andhra sanitation drive: 1) Deploy a mechanical desilting squad with high-pressure rodding/jetting equipment to clear clogged underground culverts and open channels. 2) Disinfect all cleared lanes with lime powder and anti-larval Temephos spray. 3) Regularize daily e-rickshaw waste collection under the Clean Andhra Pradesh (CLAP) program with source segregation.';
      priorityLevel = { level: 'High', reason: 'High priority: Stagnant sewage and uncollected refuse create acute vector-borne disease threats (dengue, malaria, typhoid) for village residents.' };
      recommendedDepartment = { name: 'AP Swachha Andhra Corporation / Panchayat Raj & Rural Development Department', role: 'Supervises village sanitation, solid & liquid waste management (SLWM), and sanitation staff deployment.' };
      actionPlan = {
        immediate: 'Mobilize Gram Panchayat sanitation workers to unblock choked drain points, pump out overflow, and spray disinfectant within 24 hours.',
        shortTerm: 'Repair broken drain cover slabs, desilt main village outfall drains, and establish designated twin community bins for wet/dry waste.',
        afterward: 'Construct underground soak pits, greywater management channels, and a decentralized Solid Waste Processing Center (SWPC).'
      };
      requiredResources = ['High-pressure drain jetting and de-silting suction machines', 'Bleaching powder, slaked lime, and anti-larval chemical spray (Temephos)', 'Pre-cast reinforced concrete drain cover slabs', 'Grama Sachivalayam Sanitation Secretary supervision'];
      expectedOutcome = { outcome: 'Clear, free-flowing drainage network with zero wastewater overflow into residential streets and clean public pathways.', metrics: '100% eradication of stagnant sewage pools; zero vector-borne disease outbreaks reported in the health sub-centre.', verification: 'Daily Grama Sachivalayam sanitary inspection register sign-off and photo proof.' };
    }
  }

  // =========================================================================
  // Case E: YOUTH UNEMPLOYMENT & SKILLS
  // =========================================================================
  else if (intents.isYouthEmployment) {
    if (isTe) {
      problemSummary = `గ్రామీణ యువత ఉపాధి మరియు జీవనోపాధి అవకాశాల విశ్లేషణ. వ్యవసాయంపై కాలానుగుణ ఆధారపడటం, మార్కెట్ ఆధారిత సాంకేతిక నైపుణ్యాల కొరత మరియు స్వయం ఉపాధి రుణాల లభ్యత లోపించడం ప్రధాన సమస్యలు.`;
      possibleCauses.push(
        {
          cause: 'కాలానుగుణ వ్యవసాయం వల్ల సంవత్సరంలో 4-6 నెలలు గ్రామీణ యువతకు పని లభించకపోవడం.',
          isFact: false,
          badge: 'సామాజిక-ఆర్థిక అంచనా',
          explanation: 'గ్రామీణ ఉపాధి స్వరూపంలో ప్రధాన లక్షణం.'
        },
        {
          cause: 'సాంకేతిక మార్కెట్ అవసరాలకు తగిన సర్టిఫైడ్ నైపుణ్యాలు (సోలార్, డ్రోన్, ఆటోమోటివ్, డేటా) లేకపోవడం.',
          isFact: false,
          badge: 'నైపుణ్య లోపం వాస్తవం',
          explanation: 'APSSDC ద్వారా అధికారికంగా గుర్తించబడిన అంశం.'
        }
      );
      recommendedSolution = '1) APSSDC ద్వారా మండల స్థాయిలో ఉచిత నైపుణ్య శిక్షణా శిబిరాలు మరియు జాబ్ మేళాలు నిర్వహించడం. 2) డ్రోన్ పైలటింగ్, సోలార్ టెక్నీషియన్, ఈవీ మెకానిక్ వంటి ఆధునిక కోర్సుల్లో ఉచిత శిక్షణ ఇవ్వడం. 3) ముద్ర మరియు పీఎంఈజీపీ ద్వారా స్వయం ఉపాధి కోసం రాయితీ రుణాలు అందించడం.';
      priorityLevel = { level: 'మధ్యస్థం', reason: 'యువత సాధికారత గ్రామీణ ఆర్థికాభివృద్ధికి మరియు వలసల నివారణకు అత్యంత వ్యూహాత్మకమైనది.' };
      recommendedDepartment = { name: 'నైపుణ్యాభివృద్ధి & శిక్షణ శాఖ / APSSDC & DRDA', role: 'ఉచిత నైపుణ్య శిక్షణ, ప్లేస్‌మెంట్లు, మరియు పరిశ్రమల భాగస్వామ్యం.' };
      actionPlan = {
        immediate: 'గ్రామ సచివాలయాల వద్ద నిరుద్యోగ యువత వివరాల నమోదు శిబిరాలను 2 వారాల్లో పూర్తి చేయడం.',
        shortTerm: 'సమీపంలోని నైపుణ్య హబ్/ఐటీఐ కేంద్రాలలో డిమాండ్ ఉన్న కోర్సుల్లో శిక్షణ ప్రారంభించడం.',
        afterward: 'ప్రత్యక్ష క్యాంపస్ నియామక మేళాలు నిర్వహించి ముద్ర రుణాలను మంజూరు చేయడం.'
      };
      requiredResources = ['APSSDC మొబైల్ స్కిల్ వ్యాన్ & ఐటీఐ కేంద్రాలు', 'గ్రామ సచివాలయం యువజన నమోదు కౌంటర్', 'లీడ్ డిస్ట్రిక్ట్ బ్యాంక్ (LDM) ఎంటర్‌ప్రెన్యూర్‌షిప్ డెస్క్'];
      expectedOutcome = { outcome: 'నమోదైన గ్రామీణ యువతలో 70% కంటే ఎక్కువ మందికి ఉపాధి లేదా స్వయం ఉపాధి కల్పన.', metrics: 'కుటుంబ ఆదాయంలో పెరుగుదల; గ్రామీణ ప్రాంతాల నుండి యువత వలసల నివారణ.', verification: 'APSSDC ప్లేస్‌మెంట్ రికార్డు మరియు EPFO నమోదు పత్రం.' };
    } else if (isHi) {
      problemSummary = `ग्रामीण युवाओं के रोजगार एवं कौशल अवसरों का मूल्यांकन। कृषि पर मौसमी निर्भरता और आधुनिक तकनीकी कौशल की कमी के कारण युवा आजीविका चुनौतियों का सामना करते हैं।`;
      possibleCauses.push(
        {
          cause: 'मौसमी कृषि के कारण वर्ष में कई महीने काम का अभाव।',
          isFact: false,
          badge: 'सामाजिक-आर्थिक अनुमान',
          explanation: 'ग्रामीण कार्यबल की संरचनात्मक विशेषता।'
        },
        {
          cause: 'उद्योगों की मांग के अनुरूप व्यावहारिक तकनीकी प्रमाणन की कमी।',
          isFact: false,
          badge: 'कौशल अंतर तथ्य',
          explanation: 'आंध्र प्रदेश कौशल विकास निगम (APSSDC) द्वारा चिन्हित।'
        }
      );
      recommendedSolution = '1) मंडल स्तर पर APSSDC द्वारा निःशुल्क कौशल प्रशिक्षण व रोजगार मेलों का आयोजन। 2) सोलर, ड्रोन और कृषि प्रसंस्करण जैसे क्षेत्रों में प्रमाणित प्रशिक्षण। 3) मुद्रा एवं पीएमईजीपी योजनाओं के तहत रियायती ऋण सहायता।';
      priorityLevel = { level: 'मध्यम', reason: 'ग्रामीण युवाओं का सशक्तिकरण पलायन रोकने और ग्रामीण आर्थिकी को मजबूत करने के लिए आवश्यक है।' };
      recommendedDepartment = { name: 'कौशल विकास एवं प्रशिक्षण विभाग / APSSDC एवं DRDA', role: 'मुफ्त कौशल प्रशिक्षण, उद्योग प्लेसमेंट और स्वरोजगार प्रोत्साहन।' };
      actionPlan = {
        immediate: 'ग्राम सचिवालय में शिक्षित बेरोजगार युवाओं का प्रोफाइल मैपिंग शिविर आयोजित करना।',
        shortTerm: 'नजदीकी आईटीआई/कौशल केंद्र में अल्पकालिक व्यावहारिक प्रशिक्षण शुरू करना।',
        afterward: 'रोजगार मेलों का आयोजन और पात्र युवाओं को स्वरोजगार ऋण वितरण सुनिश्चित करना।'
      };
      requiredResources = ['कौशल प्रशिक्षण वैन व आईटीआई लैब', 'ग्राम सचिवालय पंजीकरण डेस्क', 'लीड बैंक ऋण प्रकोष्ठ'];
      expectedOutcome = { outcome: 'पंजीकृत युवाओं में से 70% से अधिक को औपचारिक रोजगार या स्वरोजगार।', metrics: 'पारिवारिक आय में निरंतर वृद्धि; युवाओं के अनैच्छिक पलायन पर रोक।', verification: 'कौशल विकास निगम प्लेसमेंट रिकॉर्ड एवं ईपीएफओ पंजीकरण।' };
    } else {
      // English
      problemSummary = `Assessment of rural livelihood and employment avenues for youth in ${districtLabel}. Rural youth face seasonal agricultural underemployment, lack of local market-aligned vocational skills, and limited access to institutional credit for micro-entrepreneurship.`;
      possibleCauses.push(
        {
          cause: 'Dependence on seasonal rain-fed agriculture leading to 4-6 months of underemployment annually.',
          isFact: false,
          badge: 'Socio-Economic Assumption',
          explanation: 'Structural characteristic of the rural Andhra Pradesh workforce.'
        },
        {
          cause: 'Gap between conventional academic degrees and job-ready technical certifications (solar installation, CNC operating, drone piloting, agribusiness).',
          isFact: false,
          badge: 'Skill Gap Fact',
          explanation: 'Widely documented by the AP State Skill Development Corporation (APSSDC).'
        }
      );
      recommendedSolution = 'Implement an integrated 3-tier rural youth empowerment roadmap: 1) Organize mandal-level skill assessment and job melas through APSSDC. 2) Enroll rural youth in government-sponsored residential certification programs (DDU-GKY, PMKVY 4.0, AP Drone Academy). 3) Connect aspiring entrepreneurs to subsidized credit schemes like PMEGP and Mudra loans with seed capital support.';
      priorityLevel = { level: 'Medium', reason: 'Medium priority (strategic developmental): Youth empowerment is vital for sustainable rural income growth, preventing distress urban migration, and driving village economic vitality.' };
      recommendedDepartment = { name: 'Department of Skill Development & Training / APSSDC & DRDA', role: 'Coordinates free skill training, industry placements, apprenticeship portals, and entrepreneurship seed subsidies.' };
      actionPlan = {
        immediate: 'Conduct youth registration camps at Village Secretariats (Grama Sachivalayam) to map educational profiles and career preferences within 2 weeks.',
        shortTerm: 'Commence certified short-term skill courses at the nearest Skill Hub / ITI in high-demand trades (solar tech, EV servicing, AI data labeling, agri-processing).',
        afterward: 'Facilitate direct campus recruitment job fairs and disburse Mudra / PMEGP subsidized loan sanctions to qualified candidates.'
      };
      requiredResources = ['APSSDC Mobile Skill Training Van & ITI infrastructure', 'Panchayat youth registration kiosk at Grama Sachivalayam', 'Lead District Bank (LDM) entrepreneurship credit desk'];
      expectedOutcome = { outcome: 'Placement of over 70% of registered rural youth in formal employment or self-sustaining micro-enterprises.', metrics: 'Measurable rise in average household disposable income; zero distress youth migration from targeted mandals.', verification: 'Official APSSDC placement verification record and EPFO registration confirmation.' };
    }
  }

  // =========================================================================
  // Case F: GOVERNMENT SCHEMES & WELFARE
  // =========================================================================
  else if (intents.isSchemes) {
    if (isTe) {
      problemSummary = `డేటాబేస్‌లోని 36 ధృవీకరించబడిన ప్రభుత్వ సంక్షేమ పథకాల పరిధి మరియు లబ్ధిదారుల విస్తరణపై విశ్లేషణ. కేంద్ర మరియు ఆంధ్రప్రదేశ్ రాష్ట్ర ప్రభుత్వ పథకాలు రైతులు, మహిళలు, విద్యార్థులు, మరియు వృద్ధులకు ప్రత్యక్ష నగదు బదిలీ (DBT) ద్వారా సంక్షేమాన్ని అందిస్తున్నాయి.`;
      possibleCauses.push(
        {
          cause: `ప్లాట్‌ఫామ్ డేటాబేస్‌లో 12 వర్గాలలో 36 ధృవీకరించబడిన సంక్షేమ పథకాలు ఉన్నాయి.`,
          isFact: true,
          badge: 'డేటాబేస్ వాస్తవం',
          explanation: 'ఆంధ్రప్రదేశ్ మరియు కేంద్ర ప్రభుత్వ అధికారిక పోర్టల్స్ ద్వారా ధృవీకరించబడింది.'
        },
        {
          cause: 'దరఖాస్తు విధానం మరియు ఆధార్-బ్యాంక్ ఎన్‌పీసీఐ సీడింగ్‌పై అవగాహన లోపం.',
          isFact: false,
          badge: 'పరిపాలనా అంచనా',
          explanation: 'దీనివల్ల అర్హులైన పేదలకు సకాలంలో సహాయం అందడంలో ఆలస్యం జరుగుతుంది.'
        }
      );
      recommendedSolution = '1) గ్రామ సచివాలయాల ద్వారా లబ్ధిదారుల సామాజిక తనిఖీ జాబితాలను పారదర్శకంగా ప్రదర్శించడం. 2) బ్యాంకు ఖాతాలకు ఆధార్ ఎన్‌పీసీఐ సీడింగ్ కోసం ప్రత్యేక శిబిరాలు నిర్వహించడం. 3) అర్హులైన ప్రతి కుటుంబానికీ 100% సంతృప్త స్థాయిలో సంక్షేమ పథకాలను చేర్చడం.';
      priorityLevel = { level: 'మధ్యస్థం', reason: 'అర్హులైన పేదలందరికీ సామాజిక భద్రతా పథకాలను అందించడం ప్రభుత్వ ప్రాధాన్యత.' };
      recommendedDepartment = { name: 'గ్రామ వాలంటీర్లు / వార్డు వాలంటీర్లు & గ్రామ సచివాలయాల శాఖ (GSWS)', role: 'సంక్షేమ పథకాల డోర్‌స్టెప్ డెలివరీ, నవశకం ధృవీకరణ మరియు డీబీటీ నిర్వహణ.' };
      actionPlan = {
        immediate: 'సచివాలయ సంక్షేమ సహాయకుల ద్వారా తాజా లబ్ధిదారుల జాబితాలను ప్రదర్శించడం.',
        shortTerm: 'బ్యాంక్ సీడింగ్ లోపాలు ఉన్న కుటుంబాల కోసం 3 రోజుల ప్రత్యేక పరిష్కార శిబిరం నిర్వహించడం.',
        afterward: 'డిజిటల్ పౌర పోర్టల్ ద్వారా అర్హులైన పౌరులకు స్వయంచాలక సమాచారం అందించే వ్యవస్థను రూపొందించడం.'
      };
      requiredResources = ['నవశకం బయోమెట్రిక్ ట్యాబ్‌లు', 'బ్యాంక్ మిత్ర / కామన్ సర్వీస్ సెంటర్ సమన్వయం', 'తెలుగు సమాచార కరపత్రాలు'];
      expectedOutcome = { outcome: 'అర్హులైన ప్రతి పేద కుటుంబానికి 100% సంతృప్త స్థాయిలో ప్రభుత్వ పథకాల పంపిణీ.', metrics: 'బ్యాంక్ అకౌంట్ లింకింగ్ లోపాల వల్ల రద్దయ్యే లావాదేవీలు 0% కి చేర్చడం.', verification: 'గ్రామ సభ ఆమోదించిన సామాజిక తనిఖీ లబ్ధిదారుల జాబితా.' };
    } else if (isHi) {
      problemSummary = `डेटाबेस में 36 सत्यापित सरकारी योजनाओं की संतृप्ति एवं कवरेज का मूल्यांकन। केंद्र एवं आंध्र प्रदेश राज्य सरकार की योजनाएं किसानों, महिलाओं, छात्रों और वृद्धों को सामाजिक सुरक्षा प्रदान करती हैं।`;
      possibleCauses.push(
        {
          cause: `डेटाबेस में 12 श्रेणियों के अंतर्गत 36 सत्यापित कल्याणकारी योजनाएं उपलब्ध हैं।`,
          isFact: true,
          badge: 'डेटाबेस तथ्य',
          explanation: 'केंद्र और राज्य सरकार के आधिकारिक पोर्टलों से सत्यापित।'
        },
        {
          cause: 'आधार-बैंक खाता एनपीसीआई सीडिंग और दस्तावेजीकरण के बारे में जागरूकता का अभाव।',
          isFact: false,
          badge: 'प्रशासनिक अनुमान',
          explanation: 'जिसके कारण पात्र लाभार्थी समय पर लाभ से वंचित रह जाते हैं।'
        }
      );
      recommendedSolution = '1) ग्राम सचिवालयों द्वारा लाभार्थी सूचियों का पारदर्शी सामाजिक अंकेक्षण। 2) बैंक खातों की आधार सीडिंग हेतु विशेष शिविर लगाना। 3) शत-प्रतिशत संतृप्ति स्तर पर डीबीटी लाभ पहुंचाना।';
      priorityLevel = { level: 'मध्यम', reason: 'सभी पात्र वंचित नागरिकों तक सामाजिक सुरक्षा पहुंचाना शासन की सर्वोच्च प्राथमिकता है।' };
      recommendedDepartment = { name: 'ग्राम/वार्ड सचिवालय एवं स्वयंसेवक विभाग (GSWS)', role: 'घर-घर कल्याणकारी योजनाओं की डिलीवरी और प्रत्यक्ष लाभ अंतरण प्रबंधन।' };
      actionPlan = {
        immediate: 'ग्राम सचिवालय में पात्र लाभार्थियों की अद्यतन सूची सूचना पट्ट पर प्रदर्शित करना।',
        shortTerm: 'दस्तावेजी कमियों को दूर करने हेतु 3 दिवसीय विशेष समाधान शिविर आयोजित करना।',
        afterward: 'डिजिटल नागरिक पोर्टल के माध्यम से पात्रता अधिसूचना को स्वचालित करना।'
      };
      requiredResources = ['बायोमेट्रिक सत्यापन टैबलेट', 'बैंक मित्र / कॉमन सर्विस सेंटर समन्वय', 'सूचनात्मक ब्रोशर'];
      expectedOutcome = { outcome: 'लक्षित सामाजिक सुरक्षा योजनाओं के तहत सभी पात्र परिवारों की शत-प्रतिशत संतृप्ति।', metrics: 'बैंक लिंकिंग समस्याओं के कारण विफल लेनदेन 0% होना।', verification: 'ग्राम सभा द्वारा हस्ताक्षरित सामाजिक अंकेक्षण लाभार्थी सूची।' };
    } else {
      // English
      problemSummary = `Assessment of welfare scheme coverage and beneficiary saturation across ${stats.totalSchemes} verified government schemes in the GeoAI platform database. Government schemes offer comprehensive social security, direct benefit transfers (DBT), housing, pensions, and livelihood subsidies across Central and Andhra Pradesh state tiers.`;
      possibleCauses.push(
        {
          cause: `Database contains ${stats.totalSchemes} verified welfare schemes spanning 12 categories, with direct application links and eligibility checklists.`,
          isFact: true,
          badge: 'Database Fact',
          explanation: 'Verified through MongoDB scheme records updated for Central & AP State initiatives.'
        },
        {
          cause: 'Information asymmetry and lack of awareness regarding application documentation (e.g. ration card seeding, Aadhaar-bank NPCI linking).',
          isFact: false,
          badge: 'Administrative Assumption',
          explanation: 'Primary reason eligible rural beneficiaries miss application deadlines.'
        }
      );
      recommendedSolution = 'Execute comprehensive scheme saturation campaigns: 1) Deploy Village Volunteers and Sachivalayam Welfare Assistants to verify bi-annual social audit lists. 2) Conduct special Aadhaar-bank account NPCI active-linking camps at village secretariats. 3) Utilize the GeoAI Scheme Eligibility module to match citizens to schemes according to their income, age, landholding, and category.';
      priorityLevel = { level: 'Medium', reason: 'Medium priority: Ensuring 100% saturation of eligible beneficiaries under Central and State welfare programs maximizes socio-economic safety nets.' };
      recommendedDepartment = { name: 'Department of Gram Volunteers / Ward Volunteers & Village Secretariats (GSWS), AP', role: 'Administers grassroots doorstep delivery of welfare schemes, Navasakam verification, and DBT disbursement.' };
      actionPlan = {
        immediate: 'Direct Village Welfare and Education Assistants to publish the latest beneficiary eligibility rosters on the Sachivalayam notice board today.',
        shortTerm: 'Hold a 3-day special camp to resolve documentation defects (bank seeding, caste, income certificates) for un-saturated families.',
        afterward: 'Automate entitlement matching through the digital Citizen Portal so eligible beneficiaries are pre-notified upon scheme openings.'
      };
      requiredResources = ['Navasakam beneficiary verification biometric tablets', 'Bank Mitra / Common Service Centre (CSC) integration', 'Public informational scheme pamphlets in Telugu & English'];
      expectedOutcome = { outcome: '100% saturation of all eligible rural households under targeted welfare and social security schemes.', metrics: 'Zero rejected DBT transactions due to bank unlinking; full coverage of eligible elderly, widow, and disabled pensioners.', verification: 'Public display of approved social audit beneficiary lists signed by Gram Sabha.' };
    }
  }

  // =========================================================================
  // Case G: RURAL DEVELOPMENT PRIORITIES & GENERAL
  // =========================================================================
  else {
    if (isTe) {
      problemSummary = `సమగ్ర గ్రామీణ పాలన విశ్లేషణ. సుస్థిర గ్రామీణాభివృద్ధి కోసం వేగవంతమైన ప్రజా ఫిర్యాదుల పరిష్కారాన్ని నాణ్యమైన మౌలిక సదుపాయాల కల్పన మరియు సంక్షేమ పథకాల సమన్వయంతో అనుసంధానించడం అత్యవసరం.`;
      possibleCauses.push(
        {
          cause: hasMatchingComplaints
            ? `డేటాబేస్‌లోని ఫిర్యాదులు ప్రజా అవసరాలను స్పష్టంగా ప్రతిబింబిస్తున్నాయి: ${complaints.map(c => `${c.category} (${c.district})`).slice(0, 3).join(', ')}.`
            : 'వికేంద్రీకృత గ్రామీణ ఆవాసాలకు సమన్వయంతో కూడిన మౌలిక ప్రణాళిక అవసరం.',
          isFact: hasMatchingComplaints,
          badge: hasMatchingComplaints ? 'డేటాబేస్ వాస్తవం' : 'ప్రణాళికా అంచనా',
          explanation: hasMatchingComplaints ? 'ప్రత్యక్ష ఫిర్యాదుల సమాచారం ద్వారా ధృవీకరించబడింది.' : 'గ్రామీణ పాలనా ప్రామాణికం.'
        }
      );
      recommendedSolution = 'GeoAI 4-స్తంభాల ప్రాధాన్యతా నమూనా అమలు: 1) నీరు & ఆరోగ్యం: నిరంతర శుద్ధ తాగునీరు మరియు ప్రాథమిక ఆరోగ్య కేంద్రాల బలోపేతం. 2) రహదారులు & కాలువలు: గుంతలు లేని రోడ్లు మరియు పక్కా డ్రైనేజీ నిర్మాణం. 3) ఉపాధి & సంక్షేమ సంతృప్తత: యువతకు నైపుణ్య శిక్షణ మరియు 100% పథకాల పంపిణీ. 4) డిజిటల్ పారదర్శకత: 48 గంటల్లో ప్రజా ఫిర్యాదుల పరిష్కారం.';
      priorityLevel = { level: 'అధికం', reason: 'సమగ్ర ప్రణాళిక గ్రామీణ జీవన నాణ్యతా సూచికను మెరుగుపరుస్తుంది మరియు ప్రజాధనాన్ని సమర్థవంతంగా వినియోగిస్తుంది.' };
      recommendedDepartment = { name: 'పంచాయతీ రాజ్ & గ్రామీణాభివృద్ధి శాఖ / జిల్లా ప్రణాళికా కమిటీ', role: 'గ్రామ పంచాయతీ అభివృద్ధి ప్రణాళికలు (GPDP) మరియు ఆస్తుల జియో-ట్యాగింగ్.' };
      actionPlan = {
        immediate: 'తాగునీరు మరియు రహదారి భద్రతలో ఉన్న పెండింగ్ ఫిర్యాదులను క్లియర్ చేయడం.',
        shortTerm: '15వ ఆర్థిక సంఘం మరియు ఉపాధి హామీ నిధులతో సమగ్ర మౌలిక అభివృద్ధి ప్రణాళిక రూపొందించడం.',
        afterward: 'రియల్-టైమ్ జీఐఎస్ స్పేషియల్ మ్యాపింగ్ ద్వారా ముందస్తు నిర్వహణ వ్యవస్థను అమలు చేయడం.'
      };
      requiredResources = ['15వ ఆర్థిక సంఘం నిధులు', 'మహాత్మా గాంధీ ఉపాధి హామీ పనుల ప్రణాళిక', 'GeoAI ప్లాట్‌ఫామ్ డిజిటల్ మ్యాప్'];
      expectedOutcome = { outcome: 'గ్రామీణ మౌలిక సదుపాయాల నాణ్యతలో స్పష్టమైన పెరుగుదల మరియు జీరో పెండింగ్ ఫిర్యాదులు.', metrics: 'గ్రామీణ మౌలిక స్కోర్‌లో 25% పైగా అభివృద్ధి; సామాజిక తనిఖీల్లో 95%+ సంతృప్తి రేటింగ్.', verification: 'వార్షిక గ్రామ సభ సామాజిక తనిఖీ సర్టిఫికేట్.' };
    } else if (isHi) {
      problemSummary = `समग्र ग्रामीण शासन विश्लेषण। सतत ग्रामीण विकास के लिए त्वरित जन शिकायत निवारण को बुनियादी ढांचे के विकास और कल्याणकारी योजनाओं की संतृप्ति के साथ जोड़ना आवश्यक है।`;
      possibleCauses.push(
        {
          cause: hasMatchingComplaints
            ? `डेटाबेस में दर्ज शिकायतें जनसमस्याओं को दर्शाती हैं: ${complaints.map(c => `${c.category} (${c.district})`).slice(0, 3).join(', ')}।`
            : 'विकेंद्रीकृत ग्रामीण बस्तियों के लिए समन्वित योजना की आवश्यकता।',
          isFact: hasMatchingComplaints,
          badge: hasMatchingComplaints ? 'डेटाबेस तथ्य' : 'योजना अनुमान',
          explanation: hasMatchingComplaints ? 'लाइव शिकायतों द्वारा सत्यापित।' : 'ग्रामीण शासन का सामान्य मानक।'
        }
      );
      recommendedSolution = 'GeoAI 4-स्तंभ प्राथमिकता मॉडल का क्रियान्वयन: 1) जल एवं स्वास्थ्य: शुद्ध पेयजल और सक्रिय प्राथमिक स्वास्थ्य केंद्र। 2) कनेक्टिविटी: गड्ढा-मुक्त सड़कें और पक्की नालियां। 3) आजीविका व कल्याण: युवाओं का कौशल विकास और योजनाओं की 100% संतृप्ति। 4) डिजिटल पारदर्शिता: 48 घंटे में शिकायतों का निवारण।';
      priorityLevel = { level: 'उच्च', reason: 'समग्र नियोजन से सार्वजनिक पूंजी का सर्वोत्तम उपयोग होता है और ग्रामीण जीवन स्तर में सुधार होता है।' };
      recommendedDepartment = { name: 'पंचायत राज एवं ग्रामीण विकास विभाग / जिला योजना समिति', role: 'ग्राम पंचायत विकास योजना (GPDP) और परिसंपत्ति जीआईएस मैपिंग।' };
      actionPlan = {
        immediate: 'पेयजल और सड़क सुरक्षा की शीर्ष लंबित शिकायतों का तत्काल निवारण।',
        shortTerm: '15वें वित्त आयोग और मनरेगा फंड के समन्वय से एकीकृत बुनियादी ढांचा योजना तैयार करना।',
        afterward: 'वास्तविक समय जीआईएस मैपिंग के माध्यम से पूर्वानुमानित रखरखाव लागू करना।'
      };
      requiredResources = ['15वां वित्त आयोग फंड', 'महात्मा गांधी मनरेगा योजनाएं', 'GeoAI प्लेटफॉर्म डिजिटल मैप'];
      expectedOutcome = { outcome: 'ग्रामीण बुनियादी ढांचे के स्कोर में मापनीय सुधार और शून्य लंबित शिकायतें।', metrics: 'ग्रामीण अवसंरचना स्कोर में 25% से अधिक सुधार; सामाजिक अंकेक्षण में 95%+ संतुष्टि।', verification: 'वार्षिक ग्राम सभा सामाजिक अंकेक्षण प्रमाणपत्र।' };
    } else {
      // English
      problemSummary = `Holistic rural governance analysis based on ${stats.totalComplaints} live citizen grievances (${stats.pendingComplaints} Pending, ${stats.inProgressComplaints} In Progress) and ${stats.totalSchemes} verified government schemes in ${districtLabel}. Sustainable rural development requires harmonizing rapid grievance redressal with proactive infrastructure upgrades.`;
      possibleCauses.push(
        {
          cause: hasMatchingComplaints
            ? `Grievance density in database highlights active citizen demand across: ${complaints.map(c => `${c.category} in ${c.district}`).slice(0, 3).join(', ')}.`
            : 'Dispersed rural habitations requiring synchronized inter-departmental infrastructure planning.',
          isFact: hasMatchingComplaints,
          badge: hasMatchingComplaints ? 'Database Fact' : 'Planning Assumption',
          explanation: hasMatchingComplaints ? 'Directly substantiated by live complaints data.' : 'Standard rural governance baseline.'
        }
      );
      recommendedSolution = 'Implement the GeoAI Rural 4-Pillar Priority Model: 1) Pillar 1: Water & Health First — guarantee uninterrupted chlorinated tap water and functional PHC clinics. 2) Pillar 2: All-Weather Connectivity — eliminate pothole hazards and construct covered masonry drainage. 3) Pillar 3: Livelihood & Scheme Saturation — skill rural youth and maximize DBT scheme coverage. 4) Pillar 4: Digital Transparency — resolve grievances strictly within 48-hour SLAs using the GeoAI Platform.';
      priorityLevel = { level: 'High', reason: 'High priority: Strategic holistic planning ensures optimal return on public capital expenditure and measurable enhancement of the Rural Quality of Life Index.' };
      recommendedDepartment = { name: 'Panchayat Raj & Rural Development Department / District Planning Committee', role: 'Leads Gram Panchayat Development Plans (GPDP), asset geocoding, and inter-departmental convergence.' };
      actionPlan = {
        immediate: 'Clear top critical pending grievances in Water Supply and Road Safety; convene Mandal Level Convergence meeting within 3 days.',
        shortTerm: 'Formulate an integrated Village Infrastructure Priority Plan aligning 15th Finance Commission and NREGS allocations.',
        afterward: 'Deploy real-time GIS spatial asset tracking and predictive grievance analytics to prevent seasonal breakdowns.'
      };
      requiredResources = ['Gram Panchayat 15th Finance Commission untied grants', 'Mahatma Gandhi NREGS civil works shelf of projects', 'GeoAI Platform digital spatial map and officer dashboard'];
      expectedOutcome = { outcome: 'Measurable upgrade in village civic infrastructure score, zero critical open grievances, and full saturation of basic amenities.', metrics: 'Composite Rural Infrastructure Score improved by >25%; 95%+ citizen satisfaction rating in social audits.', verification: 'Annual Gram Sabha social audit certification and District Collector review.' };
    }
  }

  const modelName = isTe 
    ? 'GeoAI గ్రౌండెడ్ డెసిషన్ ఇంజిన్ (రిట్రీవల్-ఆగ్మెంటెడ్)'
    : isHi
    ? 'GeoAI ग्राउंडेड निर्णय इंजन (पुनर्प्राप्ति-संवर्धित)'
    : 'GeoAI Grounded Decision Support Engine (Retrieval-Augmented)';

  const disclaimer = isTe
    ? 'పరిపాలనా సలహా: ఈ విశ్లేషణ నిర్ణయాధికారుల తక్షణ కార్యాచరణ మరియు స్పందన ప్రణాళికకు సహాయపడటానికి రూపొందించబడింది. అధికారిక బడ్జెట్ ఆమోదాలు క్షేత్రస్థాయి భౌతిక తనిఖీలను అనుసరించాలి.'
    : isHi
    ? 'प्रशासनिक सलाह: यह विश्लेषण निर्णय निर्माताओं की त्वरित कार्ययोजना में सहायता हेतु तैयार किया गया है। आधिकारिक वित्तीय स्वीकृतियों हेतु स्थलीय निरीक्षण आवश्यक है।'
    : 'Advisory Decision Support: This synthesis is formulated to aid administrative decision-making and rapid response planning. All engineering estimates and statutory sanctions must follow standard departmental protocols and physical site inspections.';

  const dataSourceSummary = hasMatchingComplaints
    ? (isTe 
        ? `ప్రత్యక్ష MongoDB నుండి ${complaints.length} ఫిర్యాదులు మరియు ${schemes.length} సంక్షేమ పథకాల ఆధారంగా రూపొందించబడింది.`
        : isHi
        ? `लाइव MongoDB से ${complaints.length} शिकायतों और ${schemes.length} कल्याणकारी योजनाओं के आधार पर तैयार किया गया।`
        : `Grounded in ${complaints.length} matching complaint(s) and ${schemes.length} matching scheme(s) retrieved from live MongoDB collections.`)
    : (isTe
        ? `డేటాబేస్‌లో మొత్తం ${stats.totalComplaints} ఫిర్యాదులు మరియు ${stats.totalSchemes} పథకాలు ఉన్నాయి. సాంకేతిక నిబంధనలు మరియు ధృవీకరించిన పథకాల ఆధారంగా రూపొందించబడింది.`
        : isHi
        ? `डेटाबेस में कुल ${stats.totalComplaints} शिकायतें और ${stats.totalSchemes} योजनाएं हैं। तकनीकी मानकों और सत्यापित योजनाओं के आधार पर तैयार किया गया।`
        : `Database contains ${stats.totalComplaints} total complaints and ${stats.totalSchemes} schemes. No direct complaints match this exact combination, so analysis utilizes technical standards and verified scheme datasets.`);

  return {
    problemSummary,
    possibleCauses,
    recommendedSolution,
    priorityLevel,
    recommendedDepartment,
    actionPlan,
    requiredResources,
    relevantComplaints: complaints.slice(0, 5),
    relevantSchemes: schemes.slice(0, 4),
    expectedOutcome,
    dataEvidence: {
      hasRealData: hasMatchingComplaints,
      complaintMatchesFound: complaints.length,
      schemeMatchesFound: schemes.length,
      totalDatabaseComplaints: stats.totalComplaints,
      pendingComplaints: stats.pendingComplaints,
      inProgressComplaints: stats.inProgressComplaints,
      resolvedComplaints: stats.resolvedComplaints,
      totalDatabaseSchemes: stats.totalSchemes,
      districtFilter: detectedDistrict || (isTe ? 'అన్ని ఆంధ్రప్రదేశ్ జిల్లాలు' : isHi ? 'सभी आंध्र प्रदेश जिले' : 'All Andhra Pradesh Districts'),
      dataSourceSummary,
    },
    aiModel: modelName,
    isExternalAi: false,
    disclaimer,
    timestamp: new Date().toISOString(),
  };
};

/**
 * Process a natural language question from a Government Officer
 * Integrates:
 * 1. Semantic intent extraction
 * 2. MongoDB data retrieval (Complaints + Schemes)
 * 3. Gemini AI grounding (if AI_API_KEY is available)
 * 4. Fallback to GeoAI Grounded Rule Engine in requested language
 */
const processOfficerQuestion = async (question, options = {}) => {
  if (!question || typeof question !== 'string' || question.trim().length === 0) {
    throw new Error('Please enter a valid question.');
  }

  const cleanQuestion = question.trim();
  const language = options.language || options.context?.language || 'en';
  const intentAnalysis = analyzeQueryIntent(cleanQuestion);
  const projectData = await fetchProjectDataEvidence(intentAnalysis, language);

  // Check if Gemini AI is configured
  const apiKey = process.env.AI_API_KEY;
  const isGeminiProvider = process.env.AI_PROVIDER === 'gemini';

  if (apiKey && apiKey.trim() && isGeminiProvider) {
    try {
      const langPrompt = language === 'te' 
        ? 'Respond STRICTLY in natural, formal Telugu (తెలుగు) script for all narrative sections.' 
        : language === 'hi'
        ? 'Respond STRICTLY in natural, formal Hindi (हिन्दी) script for all narrative sections.'
        : 'Respond in clear, formal English.';

      const groundedPrompt = `You are the lead AI Decision Support Assistant for the GeoAI Rural Governance Intelligence Platform in Andhra Pradesh, India.
A Government Officer has asked this question:
"${cleanQuestion}"

${langPrompt}

REAL DATA RETRIEVED FROM MONGODB DATABASE:
- Total complaints in database: ${projectData.stats.totalComplaints} (Pending: ${projectData.stats.pendingComplaints}, In Progress: ${projectData.stats.inProgressComplaints}, Resolved: ${projectData.stats.resolvedComplaints})
- Total verified welfare schemes in database: ${projectData.stats.totalSchemes}
- Matching complaints found (${projectData.complaints.length}):
${JSON.stringify(projectData.complaints.slice(0, 4), null, 2)}
- Matching verified schemes found (${projectData.schemes.length}):
${JSON.stringify(projectData.schemes.slice(0, 4), null, 2)}
- Targeted District: ${intentAnalysis.detectedDistrict || 'Andhra Pradesh General'}

TASK:
Generate a rigorous, highly tailored, practical administrative solution.
Strict Rule: Never invent complaint counts or pretend you found records that aren't listed above. Clearly distinguish database facts from technical assumptions.

Respond STRICTLY with valid JSON matching this schema:
{
  "problemSummary": "Clear explanation of the problem in requested language",
  "possibleCauses": [
    {
      "cause": "Specific cause",
      "isFact": true/false,
      "badge": "Database Fact" or "Technical Assumption",
      "explanation": "Why this is a fact or assumption"
    }
  ],
  "recommendedSolution": "Practical, step-by-step engineering or administrative solution in requested language",
  "priorityLevel": {
    "level": "High" | "Medium" | "Low",
    "reason": "Detailed data-backed or risk-based reason in requested language"
  },
  "recommendedDepartment": {
    "name": "Official AP Department Name",
    "role": "Specific departmental mandate in requested language"
  },
  "actionPlan": {
    "immediate": "Actions in first 24-48 hours",
    "shortTerm": "Actions in next 1-2 weeks",
    "afterward": "Actions afterward / long-term preventive measures"
  },
  "requiredResources": ["resource 1", "resource 2", "resource 3"],
  "expectedOutcome": {
    "outcome": "Clear measurable intended result in requested language",
    "metrics": "Specific KPI / target",
    "verification": "How completion is verified"
  }
}`;

      const geminiRes = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey.trim()}`,
        {
          contents: [{ parts: [{ text: groundedPrompt }] }],
          generationConfig: { temperature: 0.2, maxOutputTokens: 1800 },
        },
        { timeout: 14000 }
      );

      const text = geminiRes.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const jsonMatch = text.match(/\{[\s\S]*\}/);

      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);

        return {
          problemSummary: parsed.problemSummary,
          possibleCauses: parsed.possibleCauses || [],
          recommendedSolution: parsed.recommendedSolution,
          priorityLevel: parsed.priorityLevel || { level: 'Medium', reason: 'Assessed by Gemini AI' },
          recommendedDepartment: parsed.recommendedDepartment || { name: 'Panchayat Raj & Rural Development', role: 'General Administration' },
          actionPlan: parsed.actionPlan || { immediate: '', shortTerm: '', afterward: '' },
          requiredResources: parsed.requiredResources || [],
          relevantComplaints: projectData.complaints.slice(0, 5),
          relevantSchemes: projectData.schemes.slice(0, 4),
          expectedOutcome: parsed.expectedOutcome || { outcome: '', metrics: '', verification: '' },
          dataEvidence: {
            hasRealData: projectData.complaints.length > 0,
            complaintMatchesFound: projectData.complaints.length,
            schemeMatchesFound: projectData.schemes.length,
            totalDatabaseComplaints: projectData.stats.totalComplaints,
            pendingComplaints: projectData.stats.pendingComplaints,
            inProgressComplaints: projectData.stats.inProgressComplaints,
            resolvedComplaints: projectData.stats.resolvedComplaints,
            totalDatabaseSchemes: projectData.stats.totalSchemes,
            districtFilter: intentAnalysis.detectedDistrict || (language === 'te' ? 'అన్ని ఆంధ్రప్రదేశ్ జిల్లాలు' : language === 'hi' ? 'सभी आंध्र प्रदेश जिले' : 'All Andhra Pradesh Districts'),
            dataSourceSummary: language === 'te'
              ? `జెమిని AI 1.5 ద్వారా రూపొందించబడింది, మోంగోడిబి నుండి ${projectData.complaints.length} లైవ్ ఫిర్యాదులు మరియు ${projectData.schemes.length} ధృవీకరించబడిన పథకాల ఆధారంగా.`
              : language === 'hi'
              ? `जेमिनी AI 1.5 द्वारा उत्पन्न, MongoDB से ${projectData.complaints.length} लाइव शिकायतों और ${projectData.schemes.length} सत्यापित योजनाओं पर आधारित।`
              : `Generated by Gemini AI 1.5 grounded in ${projectData.complaints.length} live complaint(s) and ${projectData.schemes.length} verified scheme(s) from MongoDB.`,
          },
          aiModel: 'Gemini AI 1.5 + GeoAI Grounded Data Retrieval',
          isExternalAi: true,
          disclaimer: language === 'te'
            ? 'సలహా నిర్ణయ మద్దతు: పరిపాలనా ప్రణాళికకు సహాయపడటానికి ఈ సంశ్లేషణ AI మరియు నిజమైన డేటాబేస్ రికార్డులతో రూపొందించబడింది. అధికారిక అనుమతులకు క్షేత్రస్థాయి ధృవీకరణ అవసరం.'
            : language === 'hi'
            ? 'सलाहकार निर्णय सहायता: प्रशासनिक योजना में सहायता के लिए यह संश्लेषण एआई और वास्तविक डेटाबेस रिकॉर्ड के साथ उत्पन्न किया गया है। आधिकारिक स्वीकृति के लिए भौतिक सत्यापन आवश्यक है।'
            : 'Advisory Decision Support: This synthesis is generated with AI and grounded in real database records to aid administrative planning. Formal sanctions require physical verification.',
          timestamp: new Date().toISOString(),
        };
      }
    } catch (err) {
      console.warn('Gemini AI API call failed or timed out. Falling back to GeoAI Grounded Decision Engine:', err.message);
    }
  }

  // Built-in Grounded Decision Engine (Default & Fallback) with Language Support
  return synthesizeRuleBasedStructuredSolution(cleanQuestion, intentAnalysis, projectData, language);
};

module.exports = {
  processOfficerQuestion,
  analyzeQueryIntent,
  fetchProjectDataEvidence,
  CATEGORY_TRANSLATIONS,
  STATUS_TRANSLATIONS,
};
