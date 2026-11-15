/**
 * Official Andhra Pradesh Government Welfare Schemes
 * Multilingual dataset — English, Telugu (te), Hindi (hi)
 * Each display field is stored as { en, te, hi } for frontend localization.
 * The "category" field remains an English enum string for backend filtering.
 */

const AP_GOVERNMENT_SCHEMES = [
  {
    name: {
      en: 'YSR Rythu Bharosa - PM KISAN',
      te: 'వైఎస్ఆర్ రైతు భరోసా - పిఎం కిసాన్',
      hi: 'वाईएसआर रैतू भरोसा - पीएम किसान',
    },
    description: {
      en: 'Comprehensive agricultural investment support scheme providing direct financial assistance of ₹13,500 per annum to all landholding farmer families and eligible tenant farmers across Andhra Pradesh.',
      te: 'ఆంధ్రప్రదేశ్ అంతటా భూమి కలిగిన రైతు కుటుంబాలకు మరియు అర్హత ఉన్న కౌలు రైతులకు సంవత్సరానికి ₹13,500 నేరుగా ఆర్థిక సహాయం అందించే సమగ్ర వ్యవసాయ పెట్టుబడి మద్దతు పథకం.',
      hi: 'आंध्र प्रदेश में सभी भूधारक किसान परिवारों और पात्र किरायेदार किसानों को प्रति वर्ष ₹13,500 की प्रत्यक्ष वित्तीय सहायता प्रदान करने वाली व्यापक कृषि निवेश सहायता योजना।',
    },
    category: 'Agriculture',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      occupation: ['Farmer', 'Agricultural Labourer'],
      gender: 'any',
      incomeLimit: 500000,
      otherCriteria: {
        en: 'Must be a cultivating farmer or tenant farmer holding CCRC card in Andhra Pradesh.',
        te: 'ఆంధ్రప్రదేశ్‌లో CCRC కార్డు కలిగిన సేద్యం చేస్తున్న రైతు లేదా కౌలు రైతుగా ఉండాలి.',
        hi: 'आंध्र प्रदेश में CCRC कार्ड रखने वाला खेती करने वाला किसान या किरायेदार किसान होना आवश्यक है।',
      },
    },
    benefits: {
      en: '₹13,500 per farmer family per year disbursed in three tranches (May ₹7,500, October ₹4,000, and January ₹2,000) directly through DBT into bank accounts.',
      te: 'రైతు కుటుంబానికి సంవత్సరానికి ₹13,500 మూడు విడతల్లో (మే ₹7,500, అక్టోబర్ ₹4,000, జనవరి ₹2,000) DBT ద్వారా బ్యాంకు ఖాతాలకు నేరుగా జమ చేయబడుతుంది.',
      hi: 'प्रति किसान परिवार प्रति वर्ष ₹13,500 तीन किश्तों में (मई ₹7,500, अक्टूबर ₹4,000, जनवरी ₹2,000) DBT के माध्यम से बैंक खाते में सीधे जमा किए जाते हैं।',
    },
    documents: {
      en: ['Aadhaar Card', 'Pattadar Passbook / Webland RoR-1B Records', 'Crop Cultivator Rights Card (CCRC) for Tenant Farmers', 'Bank Account Passbook (Aadhaar linked)'],
      te: ['ఆధార్ కార్డు', 'పట్టాదార్ పాస్‌బుక్ / వెబ్‌ల్యాండ్ RoR-1B రికార్డులు', 'కౌలు రైతులకు పంట సాగు హక్కుల కార్డు (CCRC)', 'బ్యాంకు అకౌంట్ పాస్‌బుక్ (ఆధార్ లింక్డ్)'],
      hi: ['आधार कार्ड', 'पट्टादार पासबुक / वेबलैंड RoR-1B रिकॉर्ड', 'किरायेदार किसानों के लिए फसल कृषक अधिकार कार्ड (CCRC)', 'बैंक खाता पासबुक (आधार लिंक्ड)'],
    },
    applicationInfo: {
      en: 'Apply at the nearest Rythu Bharosa Kendram (RBK) or Village Secretariat. Land verification is executed through the e-Crop (e-Panta) digital registry.',
      te: 'సమీపంలోని రైతు భరోసా కేంద్రం (RBK) లేదా గ్రామ సచివాలయంలో దరఖాస్తు చేయండి. భూ ధృవీకరణ e-పంట డిజిటల్ రిజిస్ట్రీ ద్వారా నిర్వహించబడుతుంది.',
      hi: 'निकटतम रैतू भरोसा केंद्र (RBK) या ग्राम सचिवालय में आवेदन करें। भूमि सत्यापन e-फसल (e-पंट) डिजिटल रजिस्ट्री के माध्यम से किया जाता है।',
    },
    officialSource: 'https://ysrrythubharosa.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'Dr. YSR Aarogyasri Health Scheme',
      te: 'డా. వైఎస్ఆర్ ఆరోగ్యశ్రీ ఆరోగ్య పథకం',
      hi: 'डॉ. वाईएसआर आरोग्यश्री स्वास्थ्य योजना',
    },
    description: {
      en: 'Universal health protection initiative offering cashless medical and surgical treatment for 3,255 listed procedures to all Below Poverty Line (BPL) and low-income families in Andhra Pradesh.',
      te: 'ఆంధ్రప్రదేశ్‌లోని అన్ని బిపిఎల్ మరియు తక్కువ ఆదాయ కుటుంబాలకు 3,255 నిర్దిష్ట వ్యాధులకు నగదు రహిత వైద్య మరియు శస్త్రచికిత్స చికిత్స అందించే సార్వత్రిక ఆరోగ్య రక్షణ కార్యక్రమం.',
      hi: 'आंध्र प्रदेश में सभी गरीबी रेखा से नीचे (BPL) और कम आय वाले परिवारों को 3,255 सूचीबद्ध प्रक्रियाओं के लिए कैशलेस चिकित्सा और शल्य चिकित्सा उपचार प्रदान करने वाली सार्वभौमिक स्वास्थ्य सुरक्षा योजना।',
    },
    category: 'Healthcare',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 0,
      occupation: ['Farmer', 'Agricultural Labourer', 'Rural Artisan', 'Self-Employed / Small Business', 'Daily Wage Worker', 'Student', 'Homemaker', 'Private Employee', 'Unemployed', 'Other'],
      gender: 'any',
      incomeLimit: 500000,
      otherCriteria: {
        en: 'Resident family of Andhra Pradesh possessing Dr. YSR Rice Card / BPL card.',
        te: 'డా. వైఎస్ఆర్ రైస్ కార్డ్ / బిపిఎల్ కార్డు కలిగిన ఆంధ్రప్రదేశ్ నివాసిత కుటుంబం.',
        hi: 'आंध्र प्रदेश का निवासी परिवार जिसके पास डॉ. YSR राइस कार्ड / BPL कार्ड हो।',
      },
    },
    benefits: {
      en: 'Cashless inpatient medical and surgical hospitalization up to ₹25,00,000 per family per year at over 2,000 empanelled hospitals, plus Aarogya Aasara post-op wage allowance.',
      te: '2,000 కంటే ఎక్కువ సంబంధిత ఆసుపత్రులలో కుటుంబానికి సంవత్సరానికి ₹25,00,000 వరకు నగదు రహిత ఆస్పత్రి చికిత్స, మరియు ఆరోగ్య ఆసర ఆపరేషన్ అనంతర వేతన భత్యం.',
      hi: '2,000 से अधिक एम्पैनल्ड अस्पतालों में प्रति परिवार प्रति वर्ष ₹25,00,000 तक कैशलेस इनपेशेंट चिकित्सा और शल्य चिकित्सा, साथ ही आरोग्य आसरा पोस्ट-ऑप वेतन भत्ता।',
    },
    documents: {
      en: ['Dr. YSR Rice Card / Aarogyasri Card', 'Aadhaar Card of the patient and family head', 'Doctor referral slip or emergency admission slip'],
      te: ['డా. వైఎస్ఆర్ రైస్ కార్డ్ / ఆరోగ్యశ్రీ కార్డు', 'రోగి మరియు కుటుంబ అధిపతి ఆధార్ కార్డు', 'డాక్టర్ రెఫెరల్ స్లిప్ లేదా అత్యవసర అడ్మిషన్ స్లిప్'],
      hi: ['डॉ. YSR राइस कार्ड / आरोग्यश्री कार्ड', 'रोगी और परिवार के मुखिया का आधार कार्ड', 'डॉक्टर रेफरल स्लिप या आपातकालीन प्रवेश पर्ची'],
    },
    applicationInfo: {
      en: 'Report to the Aarogya Mithra kiosk at the entrance of any empanelled hospital or register via Village/Ward Secretariat.',
      te: 'ఏ సంబంధిత ఆసుపత్రి ప్రవేశ ద్వారం వద్ద ఉన్న ఆరోగ్య మిత్ర కియోస్క్‌కు వెళ్ళండి లేదా గ్రామ/వార్డు సచివాలయం ద్వారా నమోదు చేసుకోండి.',
      hi: 'किसी भी एम्पैनल्ड अस्पताल के प्रवेश द्वार पर स्थित आरोग्य मित्र कियोस्क पर रिपोर्ट करें या ग्राम/वार्ड सचिवालय के माध्यम से पंजीकरण करें।',
    },
    officialSource: 'https://aarogyasri.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'Jagananna Amma Vodi',
      te: 'జగనన్న అమ్మ ఒడి',
      hi: 'जगनन्ना अम्मा वोडी',
    },
    description: {
      en: 'Pioneering educational incentive providing financial assistance directly to poor mothers or recognized guardians who send their children to recognized government or private schools from Class 1 to 12.',
      te: 'తమ పిల్లలను 1వ తరగతి నుండి 12వ తరగతి వరకు గుర్తింపు పొందిన ప్రభుత్వ లేదా ప్రైవేటు పాఠశాలలకు పంపే పేద తల్లులకు లేదా గుర్తింపు పొందిన సంరక్షకులకు నేరుగా ఆర్థిక సహాయం అందించే విద్యా ప్రోత్సాహ పథకం.',
      hi: 'अपने बच्चों को कक्षा 1 से 12 तक मान्यता प्राप्त सरकारी या निजी स्कूलों में भेजने वाली गरीब माताओं या मान्यता प्राप्त अभिभावकों को सीधे वित्तीय सहायता प्रदान करने वाली अग्रणी शैक्षिक प्रोत्साहन योजना।',
    },
    category: 'Education',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      occupation: ['Homemaker', 'Farmer', 'Agricultural Labourer', 'Daily Wage Worker', 'Rural Artisan', 'Self-Employed / Small Business', 'Unemployed', 'Other'],
      gender: 'female',
      incomeLimit: 144000,
      otherCriteria: {
        en: 'Mother or guardian of a school-going child with at least 75% school attendance in Andhra Pradesh.',
        te: 'ఆంధ్రప్రదేశ్‌లో కనీసం 75% పాఠశాల హాజరు కలిగిన పాఠశాల విద్యార్థి తల్లి లేదా సంరక్షకురాలు.',
        hi: 'आंध्र प्रदेश में कम से कम 75% विद्यालय उपस्थिति वाले स्कूली बच्चे की माता या अभिभावक।',
      },
    },
    benefits: {
      en: '₹15,000 per academic year directly deposited into the mother\'s Aadhaar-seeded bank account to support educational needs, school bags, and learning supplies.',
      te: 'విద్యా అవసరాలు, స్కూలు బ్యాగులు మరియు అభ్యాస సామగ్రికి మద్దతు ఇవ్వడానికి తల్లి ఆధార్ లింక్ బ్యాంకు ఖాతాలో సంవత్సరానికి ₹15,000 నేరుగా జమ చేయబడుతుంది.',
      hi: 'शैक्षिक जरूरतों, स्कूल बैग और सीखने की सामग्री के समर्थन के लिए प्रति शैक्षणिक वर्ष ₹15,000 सीधे माता के आधार-लिंक्ड बैंक खाते में जमा किए जाते हैं।',
    },
    documents: {
      en: ['Aadhaar Card of Mother & Child', 'White Ration Card / Dr. YSR Rice Card', 'School Enrollment & 75% Attendance Certificate from Headmaster', 'Bank Account Passbook of Mother'],
      te: ['తల్లి మరియు పిల్లల ఆధార్ కార్డు', 'వైట్ రేషన్ కార్డ్ / డా. వైఎస్ఆర్ రైస్ కార్డ్', 'హెడ్ మాస్టర్ నుండి పాఠశాల నమోదు మరియు 75% హాజరు సర్టిఫికేట్', 'తల్లి బ్యాంకు అకౌంట్ పాస్‌బుక్'],
      hi: ['माता और बच्चे का आधार कार्ड', 'सफेद राशन कार्ड / डॉ. YSR राइस कार्ड', 'प्रधानाध्यापक से विद्यालय नामांकन और 75% उपस्थिति प्रमाण पत्र', 'माता की बैंक खाता पासबुक'],
    },
    applicationInfo: {
      en: 'Beneficiary lists are compiled automatically by the School Education Department and displayed for social audit at Village/Ward Secretariats.',
      te: 'లబ్ధిదారుల జాబితాలు పాఠశాల విద్యాశాఖ ద్వారా స్వయంచాలకంగా సంకలించబడతాయి మరియు గ్రామ/వార్డు సచివాలయాలలో సామాజిక ఆడిట్ కోసం ప్రదర్శించబడతాయి.',
      hi: 'लाभार्थी सूचियां स्कूल शिक्षा विभाग द्वारा स्वचालित रूप से संकलित की जाती हैं और ग्राम/वार्ड सचिवालयों में सामाजिक ऑडिट के लिए प्रदर्शित की जाती हैं।',
    },
    officialSource: 'https://jaganannaammavodi.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'YSR Pension Kanuka',
      te: 'వైఎస్ఆర్ పెన్షన్ కానుక',
      hi: 'वाईएसआर पेंशन कानुका',
    },
    description: {
      en: 'Social welfare pension scheme ensuring monthly dignity allowance to senior citizens, widows, handloom weavers, toddy tappers, fishermen, traditional artisans, and persons with disabilities.',
      te: 'వృద్ధులు, వితంతువులు, చేనేత కార్మికులు, కల్లు తాటి పనివారు, మత్స్యకారులు, సంప్రదాయ చేతివృత్తుల వారికి మరియు వికలాంగులకు నెలవారీ గౌరవ భత్యం నిర్ధారించే సామాజిక సంక్షేమ పెన్షన్ పథకం.',
      hi: 'वृद्ध नागरिकों, विधवाओं, हथकरघा बुनकरों, ताड़ी नल्के करने वालों, मछुआरों, पारंपरिक कारीगरों और दिव्यांगजनों को मासिक सम्मान भत्ता सुनिश्चित करने वाली सामाजिक कल्याण पेंशन योजना।',
    },
    category: 'Social Welfare',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 60,
      occupation: ['Farmer', 'Agricultural Labourer', 'Rural Artisan', 'Daily Wage Worker', 'Homemaker', 'Unemployed', 'Other'],
      gender: 'any',
      incomeLimit: 120000,
      otherCriteria: {
        en: 'Resident of Andhra Pradesh. Age limit is 60 years for Old Age Pension, while widow and disabled pensions have relaxed age criteria.',
        te: 'ఆంధ్రప్రదేశ్ నివాసి. వృద్ధాప్య పెన్షన్‌కు వయసు పరిమితి 60 సంవత్సరాలు, అయితే వితంతు మరియు వికలాంగ పెన్షన్‌లకు సడలించిన వయో ప్రమాణాలు ఉంటాయి.',
        hi: 'आंध्र प्रदेश का निवासी। वृद्धावस्था पेंशन के लिए आयु सीमा 60 वर्ष है, जबकि विधवा और विकलांग पेंशन के लिए शिथिल आयु मानदंड हैं।',
      },
    },
    benefits: {
      en: 'Monthly financial pension of ₹3,000 for Old Age and Widow beneficiaries, and ₹6,000 to ₹15,000 per month for persons with severe disabilities, delivered at doorstep on the 1st of every month.',
      te: 'వృద్ధాప్య మరియు వితంతు లబ్ధిదారులకు నెలవారీ ₹3,000 పెన్షన్, తీవ్ర వికలాంగులకు నెలవారీ ₹6,000 నుండి ₹15,000 వరకు, ప్రతి నెల 1వ తేదీన ఇంటి వద్దకే అందజేయబడుతుంది.',
      hi: 'वृद्धावस्था और विधवा लाभार्थियों के लिए मासिक ₹3,000 पेंशन, और गंभीर विकलांग व्यक्तियों के लिए प्रति माह ₹6,000 से ₹15,000, हर महीने की पहली तारीख को घर पर वितरित की जाती है।',
    },
    documents: {
      en: ['Aadhaar Card', 'Age Proof (Birth Certificate / Voter ID / 10th Certificate)', 'Dr. YSR Rice Card / BPL Certificate', 'SADAREM Disability Certificate (for differently-abled applicants)', 'Bank Account Details'],
      te: ['ఆధార్ కార్డు', 'వయసు రుజువు (జన్మ సర్టిఫికేట్ / ఓటరు ID / 10వ తరగతి సర్టిఫికేట్)', 'డా. వైఎస్ఆర్ రైస్ కార్డ్ / బిపిఎల్ సర్టిఫికేట్', 'SADAREM వికలాంగ సర్టిఫికేట్ (వికలాంగ దరఖాస్తుదారులకు)', 'బ్యాంకు అకౌంట్ వివరాలు'],
      hi: ['आधार कार्ड', 'आयु प्रमाण (जन्म प्रमाण पत्र / मतदाता ID / 10वीं प्रमाण पत्र)', 'डॉ. YSR राइस कार्ड / BPL प्रमाण पत्र', 'SADAREM विकलांगता प्रमाण पत्र (दिव्यांग आवेदकों के लिए)', 'बैंक खाता विवरण'],
    },
    applicationInfo: {
      en: 'Submit application at the local Village/Ward Secretariat. Verification is conducted by the Welfare Assistant and approved by the MPDO.',
      te: 'స్థానిక గ్రామ/వార్డు సచివాలయంలో దరఖాస్తు సమర్పించండి. సంక్షేమ సహాయకుడు ధృవీకరిస్తాడు మరియు MPDO ఆమోదిస్తాడు.',
      hi: 'स्थानीय ग्राम/वार्ड सचिवालय में आवेदन जमा करें। कल्याण सहायक द्वारा सत्यापन किया जाता है और MPDO द्वारा अनुमोदित किया जाता है।',
    },
    officialSource: 'https://sspensions.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'YSR Cheyutha',
      te: 'వైఎస్ఆర్ చేయూత',
      hi: 'वाईएसआर चेयुथा',
    },
    description: {
      en: 'Dedicated economic empowerment scheme for women aged 45 to 60 years belonging to SC, ST, BC, and Minority communities to establish self-reliant micro-enterprises and sustainable animal husbandry units.',
      te: 'ఎస్సీ, ఎస్టీ, బీసీ మరియు మైనారిటీ వర్గాలకు చెందిన 45 నుండి 60 సంవత్సరాల వయసున్న మహిళలు స్వయం-ఆధారిత సూక్ష్మ పరిశ్రమలు మరియు పశుపోషణ యూనిట్లు స్థాపించడానికి ప్రత్యేక ఆర్థిక సాధికారత పథకం.',
      hi: 'SC, ST, BC और अल्पसंख्यक समुदायों की 45 से 60 वर्ष की महिलाओं के लिए स्वावलंबी सूक्ष्म उद्यम और पशुपालन इकाइयां स्थापित करने हेतु समर्पित आर्थिक सशक्तीकरण योजना।',
    },
    category: 'Women Empowerment',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 45,
      maxAge: 60,
      gender: 'female',
      occupation: ['Homemaker', 'Self-Employed / Small Business', 'Agricultural Labourer', 'Rural Artisan', 'Daily Wage Worker', 'Unemployed'],
      incomeLimit: 144000,
      otherCriteria: {
        en: 'Female applicant between 45 and 60 years belonging to SC, ST, BC, or Minority communities.',
        te: 'ఎస్సీ, ఎస్టీ, బీసీ లేదా మైనారిటీ వర్గాలకు చెందిన 45 నుండి 60 సంవత్సరాల మధ్య మహిళా దరఖాస్తుదారు.',
        hi: 'SC, ST, BC या अल्पसंख्यक समुदायों से संबंधित 45 से 60 वर्ष की महिला आवेदक।',
      },
    },
    benefits: {
      en: '₹18,750 per annum for four consecutive years (total ₹75,000) with direct enterprise linkage and technical training from Amul, ITC, HUL, and Reliance.',
      te: 'నాలుగు వరుస సంవత్సరాల పాటు సంవత్సరానికి ₹18,750 (మొత్తం ₹75,000) అమూల్, ITC, HUL మరియు రిలయన్స్ నుండి నేరుగా పరిశ్రమ అనుసంధానం మరియు సాంకేతిక శిక్షణతో.',
      hi: 'चार लगातार वर्षों के लिए प्रति वर्ष ₹18,750 (कुल ₹75,000) अमूल, ITC, HUL और रिलायंस से प्रत्यक्ष उद्यम संबद्धता और तकनीकी प्रशिक्षण के साथ।',
    },
    documents: {
      en: ['Aadhaar Card of Applicant', 'Integrated Caste Certificate (SC/ST/BC/Minority)', 'MeeSeva Income Certificate', 'Proof of Age (Voter ID / Birth Certificate)', 'Bank Account Passbook'],
      te: ['దరఖాస్తుదారు ఆధార్ కార్డు', 'ఇంటిగ్రేటెడ్ కుల సర్టిఫికేట్ (SC/ST/BC/మైనారిటీ)', 'మీసేవ ఆదాయ సర్టిఫికేట్', 'వయసు రుజువు (ఓటరు ID / జన్మ సర్టిఫికేట్)', 'బ్యాంకు అకౌంట్ పాస్‌బుక్'],
      hi: ['आवेदक का आधार कार्ड', 'एकीकृत जाति प्रमाण पत्र (SC/ST/BC/अल्पसंख्यक)', 'मीसेवा आय प्रमाण पत्र', 'आयु प्रमाण (मतदाता ID / जन्म प्रमाण पत्र)', 'बैंक खाता पासबुक'],
    },
    applicationInfo: {
      en: 'Register through the Welfare and Education Assistant (WEA) at your Village/Ward Secretariat during the annual Navasakam survey.',
      te: 'వార్షిక నవసాకం సర్వే సమయంలో మీ గ్రామ/వార్డు సచివాలయంలో సంక్షేమ మరియు విద్య సహాయకుడు (WEA) ద్వారా నమోదు చేసుకోండి.',
      hi: 'वार्षिक नवसाकम सर्वेक्षण के दौरान अपने ग्राम/वार्ड सचिवालय में कल्याण और शिक्षा सहायक (WEA) के माध्यम से पंजीकरण करें।',
    },
    officialSource: 'https://ysrcheyutha.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'YSR Aasara',
      te: 'వైఎస్ఆర్ ఆసర',
      hi: 'वाईएसआर आसरा',
    },
    description: {
      en: 'Flagship debt-relief scheme for rural and urban women Self-Help Groups (DWCRA) reimbursing their outstanding bank loan balances in four annual installments.',
      te: 'గ్రామీణ మరియు పట్టణ మహిళా స్వయం సహాయ బృందాల (DWCRA) బకాయి బ్యాంకు రుణ మొత్తాలను నాలుగు వార్షిక విడతల్లో చెల్లించే ప్రధాన రుణ విముక్తి పథకం.',
      hi: 'ग्रामीण और शहरी महिला स्वयं सहायता समूहों (DWCRA) के बकाया बैंक ऋण शेष को चार वार्षिक किश्तों में चुकाने वाली प्रमुख ऋण राहत योजना।',
    },
    category: 'Women Empowerment',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      gender: 'female',
      occupation: ['Homemaker', 'Self-Employed / Small Business', 'Agricultural Labourer', 'Rural Artisan', 'Daily Wage Worker'],
      incomeLimit: 180000,
      otherCriteria: {
        en: 'Active member of a recognized rural or urban Self Help Group (SHG / DWCRA) in Andhra Pradesh.',
        te: 'ఆంధ్రప్రదేశ్‌లో గుర్తింపు పొందిన గ్రామీణ లేదా పట్టణ స్వయం సహాయ బృందం (SHG / DWCRA) లో చురుకైన సభ్యురాలు.',
        hi: 'आंध्र प्रदेश में मान्यता प्राप्त ग्रामीण या शहरी स्वयं सहायता समूह (SHG / DWCRA) की सक्रिय सदस्य।',
      },
    },
    benefits: {
      en: 'Direct reimbursement of outstanding SHG bank loan amounts in four equal installments credited straight into individual members\' personal savings bank accounts.',
      te: 'బకాయి SHG బ్యాంకు రుణ మొత్తాలు నాలుగు సమాన విడతల్లో వ్యక్తిగత సభ్యుల పొదుపు బ్యాంకు ఖాతాలలో నేరుగా జమ చేయబడతాయి.',
      hi: 'बकाया SHG बैंक ऋण राशि चार समान किश्तों में सीधे व्यक्तिगत सदस्यों के व्यक्तिगत बचत बैंक खातों में जमा की जाती है।',
    },
    documents: {
      en: ['Aadhaar Card', 'SHG / DWCRA Membership Passbook', 'Bank Loan Account Confirmation Slip', 'Individual Savings Bank Account Passbook'],
      te: ['ఆధార్ కార్డు', 'SHG / DWCRA సభ్యత్వ పాస్‌బుక్', 'బ్యాంకు రుణ ఖాతా నిర్ధారణ స్లిప్', 'వ్యక్తిగత పొదుపు బ్యాంకు అకౌంట్ పాస్‌బుక్'],
      hi: ['आधार कार्ड', 'SHG / DWCRA सदस्यता पासबुक', 'बैंक ऋण खाता पुष्टि पर्ची', 'व्यक्तिगत बचत बैंक खाता पासबुक'],
    },
    applicationInfo: {
      en: 'Verified on-ground by the Village Organization (VO) and SERP/MEPMA field functionaries across all mandals of Andhra Pradesh.',
      te: 'ఆంధ్రప్రదేశ్‌లోని అన్ని మండలాలలో గ్రామ సంస్థ (VO) మరియు SERP/MEPMA క్షేత్ర అధికారుల ద్వారా గ్రౌండ్‌లో ధృవీకరించబడతుంది.',
      hi: 'आंध्र प्रदेश के सभी मंडलों में ग्राम संगठन (VO) और SERP/MEPMA क्षेत्र कार्यकर्ताओं द्वारा जमीनी स्तर पर सत्यापित किया जाता है।',
    },
    officialSource: 'https://ysraasara.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'Jagananna Vidya Deevena (RTF)',
      te: 'జగనన్న విద్యా దీవెన (RTF)',
      hi: 'जगनन्ना विद्या दीवेना (RTF)',
    },
    description: {
      en: 'Total fee reimbursement scheme ensuring full fee coverage for underprivileged students pursuing Polytechnic, ITI, Degree, Engineering, Medicine, and Post-Graduate higher education courses.',
      te: 'పాలిటెక్నిక్, ITI, డిగ్రీ, ఇంజినీరింగ్, వైద్య మరియు పోస్ట్ గ్రాడ్యుయేట్ ఉన్నత విద్యా కోర్సులు చదివే వెనుకబడిన విద్యార్థులకు పూర్తి రుసుం చెల్లింపు హామీ ఇచ్చే మొత్తం రుసుం తిరిగి చెల్లింపు పథకం.',
      hi: 'पॉलिटेक्निक, ITI, डिग्री, इंजीनियरिंग, चिकित्सा और स्नातकोत्तर उच्च शिक्षा पाठ्यक्रमों में पढ़ने वाले वंचित छात्रों के लिए पूर्ण शुल्क कवरेज सुनिश्चित करने वाली कुल शुल्क प्रतिपूर्ति योजना।',
    },
    category: 'Education',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 17,
      maxAge: 35,
      occupation: ['Student'],
      gender: 'any',
      incomeLimit: 250000,
      educationLevel: 'Intermediate',
      otherCriteria: {
        en: 'Admitted under convenor quota in an accredited college with minimum 75% aggregate attendance.',
        te: 'గుర్తింపు పొందిన కళాశాలలో కనీసం 75% సమగ్ర హాజరుతో కన్వీనర్ కోటా కింద ప్రవేశం పొందినవారు.',
        hi: 'न्यूनतम 75% समग्र उपस्थिति के साथ मान्यता प्राप्त कॉलेज में कन्वीनर कोटे के तहत प्रवेश लिया हो।',
      },
    },
    benefits: {
      en: '100% complete tuition fee reimbursement deposited quarterly directly into the student\'s mother\'s bank account.',
      te: 'విद్యార్థి తల్లి బ్యాంకు ఖాతాలో నేరుగా త్రైమాసికంగా జమ చేసే 100% పూర్తి ట్యూషన్ రుసుం తిరిగి చెల్లింపు.',
      hi: 'छात्र की माता के बैंक खाते में सीधे त्रैमासिक जमा की जाने वाली 100% पूर्ण ट्यूशन शुल्क प्रतिपूर्ति।',
    },
    documents: {
      en: ['Student Aadhaar Card & Mother Aadhaar Card', 'MeeSeva Caste & Integrated Income Certificates', 'College Admission Allotment Order', 'Previous Academic Marks Memo', 'Attendance Certificate from Principal'],
      te: ['విద్యార్థి ఆధార్ కార్డు మరియు తల్లి ఆధార్ కార్డు', 'మీసేవ కుల మరియు ఇంటిగ్రేటెడ్ ఆదాయ సర్టిఫికేట్లు', 'కళాశాల ప్రవేశ కేటాయింపు ఆర్డర్', 'మునుపటి విద్యా మార్కుల మెమో', 'ప్రిన్సిపాల్ నుండి హాజరు సర్టిఫికేట్'],
      hi: ['छात्र आधार कार्ड और माता आधार कार्ड', 'मीसेवा जाति और एकीकृत आय प्रमाण पत्र', 'कॉलेज प्रवेश आवंटन आदेश', 'पिछले शैक्षणिक अंक मेमो', 'प्राचार्य से उपस्थिति प्रमाण पत्र'],
    },
    applicationInfo: {
      en: 'Apply online via the Jnanabhumi Portal (https://jnanabhumi.ap.gov.in) through the institution college login and biometric authentication.',
      te: 'సంస్థ కళాశాల లాగిన్ మరియు బయోమెట్రిక్ ప్రమాణీకరణ ద్వారా జ్ఞానభూమి పోర్టల్ (https://jnanabhumi.ap.gov.in) ద్వారా ఆన్‌లైన్‌లో దరఖాస్తు చేయండి.',
      hi: 'संस्थान कॉलेज लॉगिन और बायोमेट्रिक प्रमाणीकरण के माध्यम से ज्ञानभूमि पोर्टल (https://jnanabhumi.ap.gov.in) के माध्यम से ऑनलाइन आवेदन करें।',
    },
    officialSource: 'https://jnanabhumi.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'Jagananna Vasathi Deevena (MTF)',
      te: 'జగనన్న వసతి దీవెన (MTF)',
      hi: 'जगनन्ना वसती दीवेना (MTF)',
    },
    description: {
      en: 'Food, hostel, and accommodation financial assistance scheme supporting rural students staying away from home for post-matric and professional university courses.',
      te: 'పోస్ట్ మెట్రిక్ మరియు వృత్తిపరమైన విశ్వవిద్యాలయ కోర్సుల కోసం ఇంటికి దూరంగా ఉన్న గ్రామీణ విద్యార్థులకు ఆహారం, హాస్టల్ మరియు వసతి ఆర్థిక సహాయ పథకం.',
      hi: 'पोस्ट-मैट्रिक और व्यावसायिक विश्वविद्यालय पाठ्यक्रमों के लिए घर से दूर रहने वाले ग्रामीण छात्रों को खाद्य, छात्रावास और आवास वित्तीय सहायता योजना।',
    },
    category: 'Education',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 17,
      maxAge: 35,
      occupation: ['Student'],
      gender: 'any',
      incomeLimit: 250000,
      otherCriteria: {
        en: 'Eligible students enrolled under Jagananna Vidya Deevena staying in government or attached hostels.',
        te: 'జగనన్న విద్యా దీవెన కింద నమోదైన మరియు ప్రభుత్వ లేదా అనుసంధానిత హాస్టళ్ళలో ఉన్న అర్హత ఉన్న విద్యార్థులు.',
        hi: 'जगनन्ना विद्या दीवेना के तहत नामांकित और सरकारी या संलग्न छात्रावासों में रहने वाले पात्र छात्र।',
      },
    },
    benefits: {
      en: 'Annual hostel boarding support of ₹10,000 for ITI students, ₹15,000 for Polytechnic students, and ₹20,000 for Degree/Engineering/University courses disbursed in two installments.',
      te: 'ITI విద్యార్థులకు ₹10,000, పాలిటెక్నిక్ విద్యార్థులకు ₹15,000, డిగ్రీ/ఇంజినీరింగ్/యూనివర్సిటీ కోర్సులకు ₹20,000 వార్షిక హాస్టల్ బోర్డింగ్ మద్దతు రెండు విడతల్లో అందజేయబడుతుంది.',
      hi: 'ITI छात्रों के लिए ₹10,000, पॉलिटेक्निक छात्रों के लिए ₹15,000 और डिग्री/इंजीनियरिंग/विश्वविद्यालय पाठ्यक्रमों के लिए ₹20,000 वार्षिक छात्रावास बोर्डिंग सहायता दो किश्तों में वितरित की जाती है।',
    },
    documents: {
      en: ['Student & Mother Aadhaar Cards', 'College ID Card & Hostel Admission Slip', 'Mother Bank Account Details', 'Dr. YSR Rice Card'],
      te: ['విద్యార్థి మరియు తల్లి ఆధార్ కార్డులు', 'కళాశాల ID కార్డు మరియు హాస్టల్ అడ్మిషన్ స్లిప్', 'తల్లి బ్యాంకు అకౌంట్ వివరాలు', 'డా. వైఎస్ఆర్ రైస్ కార్డ్'],
      hi: ['छात्र और माता के आधार कार्ड', 'कॉलेज ID कार्ड और छात्रावास प्रवेश पर्ची', 'माता बैंक खाता विवरण', 'डॉ. YSR राइस कार्ड'],
    },
    applicationInfo: {
      en: 'Sanctioned automatically alongside the Jnanabhumi Vidya Deevena admission verification at the college level.',
      te: 'కళాశాల స్థాయిలో జ్ఞానభూమి విద్యా దీవెన ప్రవేశ ధృవీకరణతో పాటు స్వయంచాలకంగా మంజూరు చేయబడుతుంది.',
      hi: 'कॉलेज स्तर पर ज्ञानभूमि विद्या दीवेना प्रवेश सत्यापन के साथ-साथ स्वचालित रूप से स्वीकृत किया जाता है।',
    },
    officialSource: 'https://jnanabhumi.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'YSR Zero Interest Crop Loan (Sunna Vaddi)',
      te: 'వైఎస్ఆర్ జీరో వడ్డీ పంట రుణం (సున్నా వడ్డీ)',
      hi: 'वाईएसआर शून्य ब्याज फसल ऋण (सुन्ना वड्डी)',
    },
    description: {
      en: '100% interest subvention scheme for agricultural crop loans up to ₹1,00,000 taken by small and marginal farmers who repay their loans within the prescribed one-year deadline.',
      te: 'నిర్ధారిత ఒక సంవత్సరం గడువులో తమ రుణాలు చెల్లించే చిన్న మరియు సన్నకారు రైతులు తీసుకున్న ₹1,00,000 వరకు వ్యవసాయ పంట రుణాలకు 100% వడ్డీ రాయితీ పథకం.',
      hi: 'नियत एक वर्ष की समय सीमा के भीतर ऋण चुकाने वाले छोटे और सीमांत किसानों द्वारा लिए गए ₹1,00,000 तक के कृषि फसल ऋण के लिए 100% ब्याज सब्सिडी योजना।',
    },
    category: 'Agriculture',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      occupation: ['Farmer', 'Agricultural Labourer'],
      gender: 'any',
      incomeLimit: 500000,
      otherCriteria: {
        en: 'Cultivating farmer with crop booked on e-Panta (e-Crop) and loan repaid within 12 months.',
        te: 'e-పంట (e-Crop) లో పంట నమోదు చేసి 12 నెలల్లోపు రుణం చెల్లించిన సేద్యం చేస్తున్న రైతు.',
        hi: 'e-पंट (e-Crop) पर फसल बुक की गई और 12 महीनों के भीतर ऋण चुकाने वाला खेती करने वाला किसान।',
      },
    },
    benefits: {
      en: 'Complete 4% interest reimbursement credited directly into farmer crop loan accounts, effectively making farm working capital zero percent interest.',
      te: 'రైతు పంట రుణ ఖాతాలలో నేరుగా జమ చేసే పూర్తి 4% వడ్డీ తిరిగి చెల్లింపు, తద్వారా వ్యవసాయ నిర్వహణ మూలధనాన్ని సున్నా వడ్డీగా మారుస్తుంది.',
      hi: 'किसान फसल ऋण खाते में सीधे जमा की जाने वाली पूर्ण 4% ब्याज प्रतिपूर्ति, जिससे कृषि कार्यशील पूंजी प्रभावी रूप से शून्य प्रतिशत ब्याज बन जाती है।',
    },
    documents: {
      en: ['Aadhaar Card', 'Pattadar Passbook / CCRC Card', 'Crop Loan Account Passbook with Timely Repayment Seal', 'e-Crop Booking Acknowledgment'],
      te: ['ఆధార్ కార్డు', 'పట్టాదార్ పాస్‌బుక్ / CCRC కార్డు', 'సకాలంలో చెల్లింపు సీల్‌తో పంట రుణ అకౌంట్ పాస్‌బుక్', 'e-పంట బుకింగ్ అక్నాలెడ్జ్‌మెంట్'],
      hi: ['आधार कार्ड', 'पट्टादार पासबुक / CCRC कार्ड', 'समय पर पुनर्भुगतान मुहर के साथ फसल ऋण खाता पासबुक', 'e-फसल बुकिंग पावती'],
    },
    applicationInfo: {
      en: 'Disbursed automatically through District Cooperative Central Banks (DCCB) and commercial banks following state database reconciliation.',
      te: 'రాష్ట్ర డేటాబేస్ రీకన్సిలియేషన్ తర్వాత జిల్లా సహకార కేంద్ర బ్యాంకులు (DCCB) మరియు వాణిజ్య బ్యాంకుల ద్వారా స్వయంచాలకంగా జమ చేయబడుతుంది.',
      hi: 'राज्य डेटाबेस समाधान के बाद जिला सहकारी केंद्रीय बैंकों (DCCB) और वाणिज्यिक बैंकों के माध्यम से स्वचालित रूप से वितरित किया जाता है।',
    },
    officialSource: 'https://karshak.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'Pradhan Mantri Awas Yojana - Gramin (PMAY-G / YSR Pedalandariki Illu)',
      te: 'ప్రధాన మంత్రి ఆవాస్ యోజన - గ్రామీణ (PMAY-G / వైఎస్ఆర్ పేదలందరికీ ఇల్లు)',
      hi: 'प्रधान मंत्री आवास योजना - ग्रामीण (PMAY-G / वाईएसआर पेदलंदरिकी इल्लू)',
    },
    description: {
      en: 'Flagship rural housing scheme granting free residential house sites and financial construction assistance to build permanent disaster-resilient pucca houses.',
      te: 'శాశ్వత వైపరీత్య-నిరోధక పక్కా ఇళ్ళు నిర్మించడానికి ఉచిత నివాస ఇంటి స్థలాలు మరియు ఆర్థిక నిర్మాణ సహాయం మంజూరు చేసే ప్రధాన గ్రామీణ నివాస పథకం.',
      hi: 'स्थायी आपदा-प्रतिरोधी पक्के मकान बनाने के लिए मुफ्त आवासीय घर के भूखंड और वित्तीय निर्माण सहायता प्रदान करने वाली प्रमुख ग्रामीण आवास योजना।',
    },
    category: 'Housing',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      occupation: ['Farmer', 'Agricultural Labourer', 'Rural Artisan', 'Daily Wage Worker', 'Self-Employed / Small Business', 'Unemployed', 'Other'],
      gender: 'any',
      incomeLimit: 180000,
      otherCriteria: {
        en: 'Rural houseless family or living in kutcha/dilapidated house in Andhra Pradesh.',
        te: 'ఆంధ్రప్రదేశ్‌లో ఇల్లు లేని గ్రామీణ కుటుంబం లేదా గుడిసె/శిథిలావస్థలో ఉన్న ఇంట్లో నివసిస్తున్నవారు.',
        hi: 'आंध्र प्रदेश में बेघर ग्रामीण परिवार या कच्चे/जर्जर मकान में रहने वाले।',
      },
    },
    benefits: {
      en: '₹1,80,000 direct financial subsidy for house construction with toilet, plus 90 person-days of wage support under MGNREGS and free water/electricity connections.',
      te: 'शौचालय सहित घर निर्माण के लिए ₹1,80,000 की प्रत्यक्ष वित्तीय सब्सिडी, साथ ही MGNREGS के तहत 90 व्यक्ति-दिन वेतन सहायता और मुफ्त पानी/बिजली कनेक्शन।',
      hi: 'टॉयलेट सहित घर निर्माण के लिए ₹1,80,000 की प्रत्यक्ष वित्तीय सब्सिडी, साथ ही MGNREGS के तहत 90 व्यक्ति-दिन वेतन सहायता और मुफ्त पानी/बिजली कनेक्शन।',
    },
    documents: {
      en: ['House Site Patta (D-Form Patta)', 'Aadhaar Card of Family Head', 'MGNREGS Job Card', 'Dr. YSR Rice Card', 'Bank Account Passbook'],
      te: ['ఇంటి స్థల పట్టా (D-ఫారమ్ పట్టా)', 'కుటుంబ యజమాని ఆధార్ కార్డు', 'MGNREGS జాబ్ కార్డు', 'డా. వైఎస్ఆర్ రైస్ కార్డ్', 'బ్యాంకు అకౌంట్ పాస్‌బుక్'],
      hi: ['मकान स्थल पट्टा (D-फॉर्म पट्टा)', 'परिवार के मुखिया का आधार कार्ड', 'MGNREGS जॉब कार्ड', 'डॉ. YSR राइस कार्ड', 'बैंक खाता पासबुक'],
    },
    applicationInfo: {
      en: 'Apply through the Housing Assistant at your Village Secretariat. Geo-tagging of construction phases is performed via the AP Housing mobile app.',
      te: 'మీ గ్రామ సచివాలయంలో హౌసింగ్ అసిస్టెంట్ ద్వారా దరఖాస్తు చేయండి. నిర్మాణ దశల జియో-ట్యాగింగ్ AP హౌసింగ్ మొబైల్ యాప్ ద్వారా నిర్వహించబడుతుంది.',
      hi: 'अपने ग्राम सचिवालय में हाउसिंग असिस्टेंट के माध्यम से आवेदन करें। निर्माण चरणों की जियो-टैगिंग AP हाउसिंग मोबाइल ऐप के माध्यम से की जाती है।',
    },
    officialSource: 'https://housing.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'MGNREGS Andhra Pradesh (Rural Employment Guarantee)',
      te: 'ఎంజిఎన్ఆర్ఈజిఎస్ ఆంధ్రప్రదేశ్ (గ్రామీణ ఉపాధి హామీ)',
      hi: 'मनरेगा आंध्र प्रदेश (ग्रामीण रोजगार गारंटी)',
    },
    description: {
      en: 'Legal entitlement guaranteeing at least 100 days of unskilled wage employment per financial year to every rural household whose adult members volunteer for public community works.',
      te: 'తమ వయోజన సభ్యులు ప్రజా సమాజ పనులలో స్వచ్ఛందంగా పాల్గొనే ప్రతి గ్రామీణ కుటుంబానికి ఆర్థిక సంవత్సరానికి కనీసం 100 రోజుల అనుభవ రహిత వేతన ఉద్యోగం హామీ ఇచ్చే చట్టపరమైన హక్కు.',
      hi: 'प्रत्येक ग्रामीण परिवार जिसके वयस्क सदस्य सार्वजनिक सामुदायिक कार्यों में स्वेच्छा से भाग लेते हैं, उन्हें प्रति वित्तीय वर्ष कम से कम 100 दिन का अकुशल मजदूरी रोजगार गारंटी देने वाला कानूनी अधिकार।',
    },
    category: 'Employment',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      occupation: ['Agricultural Labourer', 'Daily Wage Worker', 'Rural Artisan', 'Unemployed', 'Farmer'],
      gender: 'any',
      otherCriteria: {
        en: 'Adult resident of a rural Gram Panchayat in Andhra Pradesh willing to do unskilled manual work.',
        te: 'అనుభవ రహిత육 శారీరక శ్రమ చేయడానికి సిద్ధంగా ఉన్న ఆంధ్రప్రదేశ్‌లోని గ్రామీణ గ్రామ పంచాయతీ వయోజన నివాసి.',
        hi: 'आंध्र प्रदेश की ग्रामीण ग्राम पंचायत का वयस्क निवासी जो अकुशल शारीरिक श्रम करने के लिए तैयार हो।',
      },
    },
    benefits: {
      en: 'Guaranteed 100 days of manual wage employment per household at notified statutory wage rates (₹300/day) credited directly to post office/bank accounts.',
      te: 'నूట్ పరిమాణపు వేతన రేట్లలో (₹300/రోజు) ప్రతి కుటుంబానికి 100 రోజుల శారీరక వేతన ఉద్యోగం హామీ, నేరుగా పోస్ట్ ఆఫీస్/బ్యాంకు ఖాతాలకు జమ చేయబడుతుంది.',
      hi: 'अधिसूचित वैधानिक मजदूरी दर (₹300/दिन) पर प्रति परिवार 100 दिन का शारीरिक मजदूरी रोजगार की गारंटी, सीधे डाकघर/बैंक खाते में जमा।',
    },
    documents: {
      en: ['Aadhaar Card', 'MGNREGS Job Card issued by Gram Panchayat', 'Bank or Post Office Savings Passbook', 'Residential Proof'],
      te: ['ఆధార్ కార్డు', 'గ్రామ పంచాయతీ జారీ చేసిన MGNREGS జాబ్ కార్డు', 'బ్యాంకు లేదా పోస్ట్ ఆఫీస్ పొదుపు పాస్‌బుక్', 'నివాస రుజువు'],
      hi: ['आधार कार्ड', 'ग्राम पंचायत द्वारा जारी MGNREGS जॉब कार्ड', 'बैंक या डाकघर बचत पासबुक', 'आवासीय प्रमाण'],
    },
    applicationInfo: {
      en: 'Submit application for Job Card or work demand slip at the local Gram Panchayat or Village Secretariat (Field Assistant / Engineering Assistant).',
      te: 'స్థానిక గ్రామ పంచాయతీ లేదా గ్రామ సచివాలయంలో (ఫీల్డ్ అసిస్టెంట్ / ఇంజినీరింగ్ అసిస్టెంట్) జాబ్ కార్డు లేదా పని డిమాండ్ స్లిప్ కోసం దరఖాస్తు సమర్పించండి.',
      hi: 'स्थानीय ग्राम पंचायत या ग्राम सचिवालय (क्षेत्र सहायक / इंजीनियरिंग सहायक) में जॉब कार्ड या कार्य मांग पर्ची के लिए आवेदन जमा करें।',
    },
    officialSource: 'https://nrega.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'YSR Matsyakara Bharosa',
      te: 'వైఎస్ఆర్ మత్స్యకార భరోసా',
      hi: 'वाईएसआर मत्स्यकार भरोसा',
    },
    description: {
      en: 'Relief and financial security scheme for traditional, motorized, and mechanized boat fishermen during the marine fishing ban period, along with subsidized diesel and accidental insurance.',
      te: 'సముద్ర మత్స్య నిషేధ కాలంలో సంప్రదాయ, మోటార్ మరియు యంత్ర పడవ మత్స్యకారులకు సహాయం మరియు ఆర్థిక భద్రత, సబ్సిడీ డీజిల్ మరియు ప్రమాద బీమాతో పాటు.',
      hi: 'समुद्री मछली पकड़ने पर प्रतिबंध की अवधि के दौरान पारंपरिक, मोटर चालित और यांत्रिक नाव मछुआरों के लिए राहत और वित्तीय सुरक्षा योजना, सब्सिडी वाले डीजल और दुर्घटना बीमा के साथ।',
    },
    category: 'Financial Assistance',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 60,
      occupation: ['Daily Wage Worker', 'Self-Employed / Small Business', 'Rural Artisan', 'Other'],
      gender: 'any',
      incomeLimit: 150000,
      otherCriteria: {
        en: 'Traditional or motorized boat crew member/owner affected by the annual 61-day fishing ban.',
        te: 'వార్షిక 61-రోజుల మత్స్య నిషేధంతో ప్రభావితమైన సంప్రదాయ లేదా మోటార్ పడవ సిబ్బంది సభ్యుడు/యజమాని.',
        hi: 'वार्षिक 61-दिन के मछली पकड़ने के प्रतिबंध से प्रभावित पारंपरिक या मोटर चालित नाव के चालक दल के सदस्य/मालिक।',
      },
    },
    benefits: {
      en: '₹10,000 cash relief during the marine fishing ban period (April 15 to June 14), enhanced diesel subsidy of ₹9 per litre, and ₹10,00,000 accidental death insurance.',
      te: 'సముద్ర మత్స్య నిషేధ కాలంలో (ఏప్రిల్ 15 నుండి జూన్ 14) ₹10,000 నగదు సహాయం, లీటరుకు ₹9 డీజిల్ సబ్సిడీ, మరియు ₹10,00,000 ప్రమాద మరణ బీమా.',
      hi: 'समुद्री मछली पकड़ने पर प्रतिबंध की अवधि (15 अप्रैल से 14 जून) के दौरान ₹10,000 नकद राहत, प्रति लीटर ₹9 डीजल सब्सिडी, और ₹10,00,000 दुर्घटना मृत्यु बीमा।',
    },
    documents: {
      en: ['Aadhaar Card', 'Fishermen Biometric Card / Registration ID', 'Boat Registration Certificate (for boat owners)', 'Bank Account Passbook', 'Dr. YSR Rice Card'],
      te: ['ఆధార్ కార్డు', 'మత్స్యకారుల బయోమెట్రిక్ కార్డు / నమోదు ID', 'పడవ నమోదు సర్టిఫికేట్ (పడవ యజమానులకు)', 'బ్యాంకు అకౌంట్ పాస్‌బుక్', 'డా. వైఎస్ఆర్ రైస్ కార్డ్'],
      hi: ['आधार कार्ड', 'मछुआरे बायोमेट्रिक कार्ड / पंजीकरण ID', 'नाव पंजीकरण प्रमाण पत्र (नाव मालिकों के लिए)', 'बैंक खाता पासबुक', 'डॉ. YSR राइस कार्ड'],
    },
    applicationInfo: {
      en: 'Apply via the Fisheries Development Officer (FDO) at Coastal Village Secretariats or district fisheries offices.',
      te: 'తీరప్రాంత గ్రామ సచివాలయాలలో లేదా జిల్లా మత్స్య కార్యాలయాలలో మత్స్య అభివృద్ధి అధికారి (FDO) ద్వారా దరఖాస్తు చేయండి.',
      hi: 'तटीय ग्राम सचिवालयों या जिला मत्स्य कार्यालयों में मत्स्य विकास अधिकारी (FDO) के माध्यम से आवेदन करें।',
    },
    officialSource: 'https://fisheries.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'YSR Kapu Nestham',
      te: 'వైఎస్ఆర్ కాపు నేస్తం',
      hi: 'वाईएसआर कापू नेस्थम',
    },
    description: {
      en: 'Targeted economic welfare program for women aged 45 to 60 years from Kapu, Balija, Telaga, and Ontari communities to boost household income and micro-trade activities.',
      te: 'కాపు, బలిజ, తెలగ మరియు ఓంటరి వర్గాలకు చెందిన 45 నుండి 60 సంవత్సరాల మహిళలు ఇంటి ఆదాయాన్ని మరియు సూక్ష్మ వ్యాపార కార్యకలాపాలను పెంచడానికి లక్ష్య ఆర్థిక సంక్షేమ కార్యక్రమం.',
      hi: 'कापू, बालिजा, तेलगा और ओंटारी समुदायों की 45 से 60 वर्ष की महिलाओं के लिए घरेलू आय और सूक्ष्म व्यापार गतिविधियों को बढ़ावा देने के लिए लक्षित आर्थिक कल्याण कार्यक्रम।',
    },
    category: 'Women Empowerment',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 45,
      maxAge: 60,
      gender: 'female',
      occupation: ['Homemaker', 'Self-Employed / Small Business', 'Agricultural Labourer', 'Rural Artisan', 'Daily Wage Worker'],
      incomeLimit: 144000,
      otherCriteria: {
        en: 'Women belonging to Kapu, Balija, Telaga, or Ontari communities holding valid MeeSeva caste certification.',
        te: 'చెల్లుబాటు అయ్యే మీసేవ కుల ప్రమాణీకరణ కలిగిన కాపు, బలిజ, తెలగ లేదా ఓంటరి వర్గాలకు చెందిన మహిళలు.',
        hi: 'वैध मीसेवा जाति प्रमाणीकरण रखने वाली कापू, बालिजा, तेलगा या ओंटारी समुदायों की महिलाएं।',
      },
    },
    benefits: {
      en: '₹15,000 per annum for five consecutive years (total ₹75,000) deposited directly into beneficiary bank accounts through DBT.',
      te: 'ఐదు వరుస సంవత్సరాల పాటు సంవత్సరానికి ₹15,000 (మొత్తం ₹75,000) DBT ద్వారా నేరుగా లబ్ధిదారుల బ్యాంకు ఖాతాలకు జమ చేయబడుతుంది.',
      hi: 'पांच लगातार वर्षों के लिए प्रति वर्ष ₹15,000 (कुल ₹75,000) DBT के माध्यम से सीधे लाभार्थी बैंक खातों में जमा किए जाते हैं।',
    },
    documents: {
      en: ['Aadhaar Card', 'Integrated Caste Certificate (Kapu/Balija/Telaga/Ontari)', 'MeeSeva Income Certificate', 'Proof of Age (Birth Certificate / Voter ID)', 'Bank Account Passbook'],
      te: ['ఆధార్ కార్డు', 'ఇంటిగ్రేటెడ్ కుల సర్టిఫికేట్ (కాపు/బలిజ/తెలగ/ఓంటరి)', 'మీసేవ ఆదాయ సర్టిఫికేట్', 'వయసు రుజువు (జన్మ సర్టిఫికేట్ / ఓటరు ID)', 'బ్యాంకు అకౌంట్ పాస్‌బుక్'],
      hi: ['आधार कार्ड', 'एकीकृत जाति प्रमाण पत्र (कापू/बालिजा/तेलगा/ओंटारी)', 'मीसेवा आय प्रमाण पत्र', 'आयु प्रमाण (जन्म प्रमाण पत्र / मतदाता ID)', 'बैंक खाता पासबुक'],
    },
    applicationInfo: {
      en: 'Enroll at your local Village/Ward Secretariat through the Welfare and Education Assistant during the Navasakam beneficiary verification.',
      te: 'నవసాకం లబ్ధిదారు ధృవీకరణ సమయంలో మీ స్థానిక గ్రామ/వార్డు సచివాలయంలో సంక్షేమ మరియు విద్య సహాయకుడు ద్వారా నమోదు చేసుకోండి.',
      hi: 'नवसाकम लाभार्थी सत्यापन के दौरान अपने स्थानीय ग्राम/वार्ड सचिवालय में कल्याण और शिक्षा सहायक के माध्यम से नामांकन करें।',
    },
    officialSource: 'https://navasakam.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'YSR Vahana Mitra',
      te: 'వైఎస్ఆర్ వాహన మిత్ర',
      hi: 'वाईएसआर वाहन मित्र',
    },
    description: {
      en: 'Annual financial support scheme for self-employed auto-rickshaw, taxi, and maxi-cab driver-owners in Andhra Pradesh to meet statutory vehicle fitness and operating costs.',
      te: 'ఆంధ్రప్రదేశ్‌లో స్వయం ఉపాధి ఆటో రిక్షా, టాక్సీ మరియు మాక్సి-క్యాబ్ చోదక-యజమానులకు వారి వాహన అర్హత మరియు నిర్వహణ ఖర్చులను తీర్చడానికి వార్షిక ఆర్థిక మద్దతు పథకం.',
      hi: 'आंध्र प्रदेश में स्व-रोजगार ऑटो-रिक्शा, टैक्सी और मैक्सी-कैब चालक-मालिकों के लिए वैधानिक वाहन फिटनेस और परिचालन लागत को पूरा करने के लिए वार्षिक वित्तीय सहायता योजना।',
    },
    category: 'Financial Assistance',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      occupation: ['Self-Employed / Small Business', 'Daily Wage Worker', 'Other'],
      gender: 'any',
      incomeLimit: 200000,
      otherCriteria: {
        en: 'Must possess a valid commercial driving licence and own an auto-rickshaw, taxi, or maxi-cab.',
        te: 'చెల్లుబాటు అయ్యే వాణిజ్య వాహన చోదక లైసెన్సు కలిగి ఆటో రిక్షా, టాక్సీ లేదా మాక్సి-క్యాబ్ కలిగి ఉండాలి.',
        hi: 'वैध वाणिज्यिक ड्राइविंग लाइसेंस रखना और ऑटो-रिक्शा, टैक्सी, या मैक्सी-कैब का मालिक होना आवश्यक है।',
      },
    },
    benefits: {
      en: '₹10,000 annual direct cash transfer credited before the festive season to cover vehicle insurance, fitness certificate renewal, and preventive maintenance.',
      te: 'వాహన బీమా, అర్హత సర్టిఫికేట్ పునరుద్ధరణ మరియు నివారణ నిర్వహణను కవర్ చేయడానికి పండుగ సీజన్ ముందు ₹10,000 వార్షిక నేరు నగదు బదిలీ.',
      hi: 'वाहन बीमा, फिटनेस प्रमाण पत्र नवीनीकरण और निवारक रखरखाव को कवर करने के लिए त्योहारी सीज़न से पहले ₹10,000 वार्षिक प्रत्यक्ष नकद हस्तांतरण।',
    },
    documents: {
      en: ['Aadhaar Card', 'Commercial Driving Licence', 'Vehicle Registration Certificate (RC in applicant name)', 'Vehicle Fitness Certificate & Valid Pollution Certificate', 'Bank Account Passbook'],
      te: ['ఆధార్ కార్డు', 'వాణిజ్య వాహన చోదక లైసెన్సు', 'వాహన నమోదు సర్టిఫికేట్ (దరఖాస్తుదారు పేరుపై RC)', 'వాహన అర్హత సర్టిఫికేట్ మరియు చెల్లుబాటు అయ్యే కాలుష్య సర్టిఫికేట్', 'బ్యాంకు అకౌంట్ పాస్‌బుక్'],
      hi: ['आधार कार्ड', 'वाणिज्यिक ड्राइविंग लाइसेंस', 'वाहन पंजीकरण प्रमाण पत्र (आवेदक के नाम पर RC)', 'वाहन फिटनेस प्रमाण पत्र और वैध प्रदूषण प्रमाण पत्र', 'बैंक खाता पासबुक'],
    },
    applicationInfo: {
      en: 'Submit application online through the AP Transport Department portal (https://aptransport.org) or at the Village/Ward Secretariat.',
      te: 'AP రవాణా శాఖ పోర్టల్ (https://aptransport.org) ద్వారా ఆన్‌లైన్‌లో లేదా గ్రామ/వార్డు సచివాలయంలో దరఖాస్తు సమర్పించండి.',
      hi: 'AP परिवहन विभाग पोर्टल (https://aptransport.org) के माध्यम से ऑनलाइन या ग्राम/वार्ड सचिवालय में आवेदन जमा करें।',
    },
    officialSource: 'https://aptransport.org',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'YSR Netanna Nestham',
      te: 'వైఎస్ఆర్ నేతన్న నేస్తం',
      hi: 'वाईएसआर नेतन्ना नेस्थम',
    },
    description: {
      en: 'Financial security and loom modernization assistance for handloom weaver families owning working pit looms or frame looms across traditional weaving clusters of Andhra Pradesh.',
      te: 'ఆంధ్రప్రదేశ్‌లోని సంప్రదాయ వస్త్ర కేంద్రాల్లో పని చేస్తున్న గొయ్యి మగ్గాలు లేదా ఫ్రేమ్ మగ్గాలు కలిగిన చేనేత కుటుంబాలకు ఆర్థిక భద్రత మరియు మగ్గ ఆధునికీకరణ సహాయం.',
      hi: 'आंध्र प्रदेश के पारंपरिक बुनाई क्लस्टरों में काम करने वाले गड्ढा करघों या फ्रेम करघों के स्वामित्व वाले हथकरघा बुनकर परिवारों के लिए वित्तीय सुरक्षा और करघा आधुनिकीकरण सहायता।',
    },
    category: 'Rural Development',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      occupation: ['Rural Artisan', 'Self-Employed / Small Business', 'Daily Wage Worker'],
      gender: 'any',
      incomeLimit: 150000,
      otherCriteria: {
        en: 'Handloom weaver family owning a working handloom and registered with the Handloom Department or Primary Weavers Cooperative Society.',
        te: 'పని చేస్తున్న చేనేత మగ్గం కలిగి చేనేత శాఖ లేదా ప్రాథమిక నేత కోపరేటివ్ సొసైటీలో నమోదైన చేనేత కుటుంబం.',
        hi: 'काम करने वाला हथकरघा रखने वाला और हथकरघा विभाग या प्राथमिक बुनकर सहकारी समिति के साथ पंजीकृत हथकरघा बुनकर परिवार।',
      },
    },
    benefits: {
      en: '₹24,000 per year directly credited into the weaver\'s bank account to purchase high-count yarn, modern jacquards, and upgrade loom equipment.',
      te: 'ఉన్నత-కౌంట్ నూలు కొనుగోలుకు, ఆధునిక జాకార్డ్‌లకు మరియు మగ్గ పరికరాల అప్‌గ్రేడ్‌కు నేత వారి బ్యాంకు ఖాతాలో నేరుగా సంవత్సరానికి ₹24,000 జమ చేయబడుతుంది.',
      hi: 'उच्च-काउंट धागा खरीदने, आधुनिक जैकार्ड और करघा उपकरण को अपग्रेड करने के लिए बुनकर के बैंक खाते में सीधे प्रति वर्ष ₹24,000 जमा किए जाते हैं।',
    },
    documents: {
      en: ['Aadhaar Card of Weaver', 'Handloom Department / Cooperative Society Registration ID', 'Bank Account Passbook', 'Dr. YSR Rice Card'],
      te: ['నేతవారి ఆధార్ కార్డు', 'చేనేత శాఖ / కోపరేటివ్ సొసైటీ నమోదు ID', 'బ్యాంకు అకౌంట్ పాస్‌బుక్', 'డా. వైఎస్ఆర్ రైస్ కార్డ్'],
      hi: ['बुनकर का आधार कार्ड', 'हथकरघा विभाग / सहकारी समिति पंजीकरण ID', 'बैंक खाता पासबुक', 'डॉ. YSR राइस कार्ड'],
    },
    applicationInfo: {
      en: 'Inspected physically by the Assistant Director of Handlooms & Textiles through Village Secretariat ward surveys.',
      te: 'గ్రామ సచివాలయ వార్డు సర్వేల ద్వారా చేనేత మరియు వస్త్ర సహాయ సంచాలకుడు శారీరకంగా తనిఖీ చేస్తారు.',
      hi: 'ग्राम सचिवालय वार्ड सर्वेक्षणों के माध्यम से हथकरघा और वस्त्र सहायक निदेशक द्वारा शारीरिक रूप से निरीक्षण किया जाता है।',
    },
    officialSource: 'https://navasakam.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'AP Free Crop Insurance (YSR Uchitha Panta Bima)',
      te: 'ఏపీ ఉచిత పంట బీమా (వైఎస్ఆర్ ఉచిత పంట బీమా)',
      hi: 'एपी मुफ्त फसल बीमा (वाईएसआर उचित पंट बीमा)',
    },
    description: {
      en: 'Comprehensive universal crop insurance program where the Andhra Pradesh Government bears the complete 100% premium share on behalf of all cultivating farmers for notified crops.',
      te: 'ఆంధ్రప్రదేశ్ ప్రభుత్వం నోటిఫైడ్ పంటల కోసం అన్ని సేద్యం చేస్తున్న రైతుల తరపున పూర్తి 100% ప్రీమియం వాటా భరించే సమగ్ర సార్వత్రిక పంట బీమా కార్యక్రమం.',
      hi: 'व्यापक सार्वभौमिक फसल बीमा कार्यक्रम जिसमें आंध्र प्रदेश सरकार अधिसूचित फसलों के लिए सभी खेती करने वाले किसानों की ओर से पूरा 100% प्रीमियम हिस्सा वहन करती है।',
    },
    category: 'Agriculture',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      occupation: ['Farmer', 'Agricultural Labourer'],
      gender: 'any',
      otherCriteria: {
        en: 'Farmer cultivating notified crops digitally booked under the e-Crop (e-Panta) system in Andhra Pradesh.',
        te: 'ఆంధ్రప్రదేశ్‌లో e-పంట (e-Crop) వ్యవస్థ కింద డిజిటల్‌గా నమోదు చేసిన నోటిఫైడ్ పంటలు సాగు చేస్తున్న రైతు.',
        hi: 'आंध्र प्रदेश में e-फसल (e-पंट) प्रणाली के तहत डिजिटल रूप से बुक की गई अधिसूचित फसलों की खेती करने वाला किसान।',
      },
    },
    benefits: {
      en: 'Full claim compensation for localized natural calamities, mid-season adversity, and yield loss directly settled without any premium burden on the farmer.',
      te: 'స్థానిక ప్రకృతి విపత్తులు, మధ్య సీజన్ ప్రతికూలత మరియు దిగుబడి నష్టానికి రైతుపై ప్రీమియం భారం లేకుండా నేరుగా పూర్తి క్లెయిమ్ పరిహారం.',
      hi: 'स्थानीयकृत प्राकृतिक आपदाओं, मध्य-मौसम प्रतिकूलता और उपज हानि के लिए किसान पर किसी भी प्रीमियम बोझ के बिना सीधे पूर्ण दावा मुआवजा।',
    },
    documents: {
      en: ['e-Crop Booking (e-Panta) Acknowledgment', 'Aadhaar Card linked to NPCI', 'Pattadar Passbook / CCRC Card', 'Bank Account Details'],
      te: ['e-పంట బుకింగ్ (e-Crop) అక్నాలెడ్జ్‌మెంట్', 'NPCI కి లింక్ అయిన ఆధార్ కార్డు', 'పట్టాదార్ పాస్‌బుక్ / CCRC కార్డు', 'బ్యాంకు అకౌంట్ వివరాలు'],
      hi: ['e-फसल बुकिंग (e-पंट) पावती', 'NPCI से लिंक आधार कार्ड', 'पट्टादार पासबुक / CCRC कार्ड', 'बैंक खाता विवरण'],
    },
    applicationInfo: {
      en: 'Zero application process — enrollment is completely automated through the seasonal e-Crop verification performed at Rythu Bharosa Kendrams (RBKs).',
      te: 'शून्य दरఖాస్తు ప్రక్రియ — రైతు భరోసా కేంద్రాల (RBKs) వద్ద నిర్వహించే కాలానుగుణ e-పంట ధృవీకరణ ద్వారా నమోదు పూర్తిగా స్వయంచాలకంగా జరుగుతుంది.',
      hi: 'शून्य आवेदन प्रक्रिया — रैतू भरोसा केंद्रों (RBKs) पर किए जाने वाले मौसमी e-फसल सत्यापन के माध्यम से नामांकन पूरी तरह से स्वचालित है।',
    },
    officialSource: 'https://karshak.ap.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'YSR Law Nestham',
      te: 'వైఎస్ఆర్ లా నేస్తం',
      hi: 'वाईएसआर लॉ नेस्थम',
    },
    description: {
      en: 'Professional sustenance allowance for young law graduates enrolling at the Bar Council of Andhra Pradesh to support them during their initial formative years of legal practice.',
      te: 'ఆంధ్రప్రదేశ్ బార్ కౌన్సిల్‌లో నమోదు చేసుకుంటున్న యువ న్యాయ స్నాతకులు వారి న్యాయ వృత్తి ప్రారంభ సంవత్సరాల సమయంలో వారికి మద్దతు ఇవ్వడానికి వృత్తిపరమైన జీవనోపాధి భత్యం.',
      hi: 'आंध्र प्रदेश बार काउंसिल में नामांकन कराने वाले युवा कानून स्नातकों के लिए कानूनी अभ्यास के प्रारंभिक वर्षों में उन्हें समर्थन देने के लिए व्यावसायिक जीवनयापन भत्ता।',
    },
    category: 'Employment',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 21,
      maxAge: 35,
      occupation: ['Student', 'Self-Employed / Small Business', 'Other'],
      gender: 'any',
      incomeLimit: 250000,
      educationLevel: 'Graduate',
      otherCriteria: {
        en: 'Law graduate (LLB/BL) registered with the Bar Council of Andhra Pradesh with less than 3 years of bar practice.',
        te: 'ఆంధ్రప్రదేశ్ బార్ కౌన్సిల్‌లో నమోదైన మరియు 3 సంవత్సరాల కంటే తక్కువ బార్ ప్రాక్టీస్ ఉన్న న్యాయ స్నాతకుడు (LLB/BL).',
        hi: 'आंध्र प्रदेश बार काउंसिल के साथ पंजीकृत और 3 वर्ष से कम बार अभ्यास वाले कानून स्नातक (LLB/BL)।',
      },
    },
    benefits: {
      en: 'Monthly financial stipend of ₹5,000 disbursed directly into the junior advocate\'s bank account for up to three years of active junior advocacy.',
      te: 'మూడు సంవత్సరాల వరకు చురుకైన జూనియర్ న్యాయవాదిత్వం కోసం జూనియర్ న్యాయవాది బ్యాంకు ఖాతాలో నేరుగా నెలకు ₹5,000 ఆర్థిక స్టైపెండ్.',
      hi: 'तीन वर्षों तक सक्रिय जूनियर वकालत के लिए जूनियर अधिवक्ता के बैंक खाते में सीधे मासिक ₹5,000 वित्तीय वजीफा।',
    },
    documents: {
      en: ['Aadhaar Card', 'Law Degree Certificate (LLB / BL)', 'Bar Council of Andhra Pradesh Enrollment Certificate', 'Senior Advocate Certificate of Active Practice (with 15+ years experience)', 'Bank Account Passbook'],
      te: ['ఆధార్ కార్డు', 'న్యాయ డిగ్రీ సర్టిఫికేట్ (LLB / BL)', 'ఆంధ్రప్రదేశ్ బార్ కౌన్సిల్ నమోదు సర్టిఫికేట్', 'సీనియర్ న్యాయవాది చురుకైన వృత్తి సర్టిఫికేట్ (15+ సంవత్సరాల అనుభవంతో)', 'బ్యాంకు అకౌంట్ పాస్‌బుక్'],
      hi: ['आधार कार्ड', 'कानून डिग्री प्रमाण पत्र (LLB / BL)', 'आंध्र प्रदेश बार काउंसिल नामांकन प्रमाण पत्र', 'वरिष्ठ अधिवक्ता सक्रिय अभ्यास प्रमाण पत्र (15+ वर्ष अनुभव के साथ)', 'बैंक खाता पासबुक'],
    },
    applicationInfo: {
      en: 'Apply online on the AP Law Department portal (https://aplawdepartment.gov.in) with digital verification at Village/Ward Secretariats.',
      te: 'గ్రామ/వార్డు సచివాలయాల వద్ద డిజిటల్ ధృవీకరణతో AP న్యాయ శాఖ పోర్టల్ (https://aplawdepartment.gov.in) లో ఆన్‌లైన్‌లో దరఖాస్తు చేయండి.',
      hi: 'ग्राम/वार्ड सचिवालयों में डिजिटल सत्यापन के साथ AP कानून विभाग पोर्टल (https://aplawdepartment.gov.in) पर ऑनलाइन आवेदन करें।',
    },
    officialSource: 'https://aplawdepartment.gov.in',
    active: true,
    isDemoData: false,
  },

  {
    name: {
      en: 'YSR EBC Nestham',
      te: 'వైఎస్ఆర్ EBC నేస్తం',
      hi: 'वाईएसआर EBC नेस्थम',
    },
    description: {
      en: 'Social welfare initiative extending direct financial aid to economically backward women aged 45 to 60 years from upper caste communities who are not covered under SC/ST/BC/Kapu/Minority schemes.',
      te: 'SC/ST/BC/కాపు/మైనారిటీ పథకాల కింద కవర్ కాని అగ్ర కుల వర్గాల 45 నుండి 60 సంవత్సరాల ఆర్థికంగా వెనుకబడిన మహిళలకు నేరుగా ఆర్థిక సహాయం అందించే సామాజిక సంక్షేమ కార్యక్రమం.',
      hi: 'SC/ST/BC/कापू/अल्पसंख्यक योजनाओं के तहत कवर नहीं होने वाले उच्च जाति समुदायों की 45 से 60 वर्ष की आर्थिक रूप से पिछड़ी महिलाओं को प्रत्यक्ष वित्तीय सहायता प्रदान करने वाली सामाजिक कल्याण पहल।',
    },
    category: 'Women Empowerment',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 45,
      maxAge: 60,
      gender: 'female',
      occupation: ['Homemaker', 'Self-Employed / Small Business', 'Agricultural Labourer', 'Rural Artisan', 'Daily Wage Worker'],
      incomeLimit: 144000,
      otherCriteria: {
        en: 'Poor women aged 45 to 60 from Economically Backward Classes (EBC) (Reddy, Kamma, Brahmin, Arya Vysya, Kshatriya, etc.).',
        te: 'ఆర్థికంగా వెనుకబడిన వర్గాల (EBC) నుండి 45 నుండి 60 సంవత్సరాల పేద మహిళలు (రెడ్డి, కమ్మ, బ్రాహ్మణ, ఆర్య వైశ్య, క్షత్రియ మొదలైనవి).',
        hi: 'आर्थिक रूप से पिछड़े वर्गों (EBC) की 45 से 60 वर्ष की गरीब महिलाएं (रेड्डी, कम्मा, ब्राह्मण, आर्य वैश्य, क्षत्रिय, आदि)।',
      },
    },
    benefits: {
      en: '₹15,000 per year for three years (total ₹45,000) deposited directly into beneficiary bank accounts to establish micro-business and livelihood units.',
      te: 'సూక్ష్మ వ్యాపారం మరియు జీవనోపాధి యూనిట్లు స్థాపించడానికి మూడు సంవత్సరాల పాటు సంవత్సరానికి ₹15,000 (మొత్తం ₹45,000) నేరుగా లబ్ధిదారుల బ్యాంకు ఖాతాలకు జమ చేయబడుతుంది.',
      hi: 'सूक्ष्म व्यवसाय और आजीविका इकाइयां स्थापित करने के लिए तीन वर्षों के लिए प्रति वर्ष ₹15,000 (कुल ₹45,000) सीधे लाभार्थी बैंक खातों में जमा किए जाते हैं।',
    },
    documents: {
      en: ['Aadhaar Card', 'MeeSeva EBC / Income Certificate', 'Date of Birth Proof (Birth Certificate / Voter ID)', 'Dr. YSR Rice Card', 'Bank Account Passbook'],
      te: ['ఆధార్ కార్డు', 'మీసేవ EBC / ఆదాయ సర్టిఫికేట్', 'జన్మ తేదీ రుజువు (జన్మ సర్టిఫికేట్ / ఓటరు ID)', 'డా. వైఎస్ఆర్ రైస్ కార్డ్', 'బ్యాంకు అకౌంట్ పాస్‌బుక్'],
      hi: ['आधार कार्ड', 'मीसेवा EBC / आय प्रमाण पत्र', 'जन्म तिथि प्रमाण (जन्म प्रमाण पत्र / मतदाता ID)', 'डॉ. YSR राइस कार्ड', 'बैंक खाता पासबुक'],
    },
    applicationInfo: {
      en: 'Submit application at the Village/Ward Secretariat with preliminary verification by the Welfare and Education Assistant.',
      te: 'సంక్షేమ మరియు విద్య సహాయకుడు ప్రారంభిక ధృవీకరణతో గ్రామ/వార్డు సచివాలయంలో దరఖాస్తు సమర్పించండి.',
      hi: 'कल्याण और शिक्षा सहायक द्वारा प्रारंभिक सत्यापन के साथ ग्राम/वार्ड सचिवालय में आवेदन जमा करें।',
    },
    officialSource: 'https://navasakam.ap.gov.in',
    active: true,
    isDemoData: false,
  },
];

module.exports = AP_GOVERNMENT_SCHEMES;
