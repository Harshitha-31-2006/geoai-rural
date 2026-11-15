/**
 * Predefined and Dynamic Data Translations for GeoAI Rural Governance Platform
 * Supports Telugu (తెలుగు), Hindi (हिन्दी), and English.
 * 
 * Provides translation dictionaries and resolution helpers for:
 * 1. Government Teams, Departments, Areas, and Officer Designations
 * 2. Predefined Complaints Descriptions & Metadata
 * 3. AI Insights (Problem Identified, Analysis, Solution, Field Action, Causes, Steps, Time, Department)
 * 4. Andhra Pradesh Districts, Mandals, and Villages
 */

export const DISTRICT_TRANSLATIONS = {
  'Alluri Sitharama Raju': { te: 'అల్లూరి సీతారామరాజు', hi: 'अल्लूरी सीताराम राजू' },
  'Anakapalli': { te: 'అనకాపల్లి', hi: 'अनकापल्ली' },
  'Ananthapuramu': { te: 'అనంతపురం', hi: 'अनंतपुर' },
  'Annamayya': { te: 'అన్నమయ్య', hi: 'अन्नामय्या' },
  'Bapatla': { te: 'బాపట్ల', hi: 'बापटला' },
  'Chittoor': { te: 'చిత్తూరు', hi: 'चित्तूर' },
  'Dr. B.R. Ambedkar Konaseema': { te: 'డా. బి.ఆర్. అంబేద్కర్ కోనసీమ', hi: 'डॉ. बी.आर. अंबेडकर कोनसीमा' },
  'East Godavari': { te: 'తూర్పు గోదావరి', hi: 'पूर्वी गोदावरी' },
  'Eluru': { te: 'ఏలూరు', hi: 'एलुरु' },
  'Guntur': { te: 'గుంటూరు', hi: 'गुंटूर' },
  'Kakinada': { te: 'కాకినాడ', hi: 'काकीनाडा' },
  'Krishna': { te: 'కృష్ణా', hi: 'कृष्णा' },
  'Kurnool': { te: 'కర్నూలు', hi: 'कुरनूल' },
  'Nandyal': { te: 'నంద్యాల', hi: 'नंद्याल' },
  'NTR': { te: 'ఎన్టీఆర్', hi: 'एनटीआर' },
  'Palnadu': { te: 'పల్నాడు', hi: 'पलनाडु' },
  'Parvathipuram Manyam': { te: 'పార్వతీపురం మన్యం', hi: 'पार्वतीपुरम मान्यम' },
  'Prakasam': { te: 'ప్రకాశం', hi: 'प्रकाशम' },
  'Srikakulam': { te: 'శ్రీకాకుళం', hi: 'श्रीकाकुलम' },
  'Sri Potti Sriramulu Nellore': { te: 'శ్రీ పొట్టి శ్రీరాములు నెల్లూరు', hi: 'श्री पोट्टी श्रीरामुलु नेल्लोर' },
  'Sri Sathya Sai': { te: 'శ్రీ సత్యసాయి', hi: 'श्री सत्य साई' },
  'Tirupati': { te: 'తిరుపతి', hi: 'तिरुपति' },
  'Visakhapatnam': { te: 'విశాఖపట్నం', hi: 'विशाखापत्तनम' },
  'Vizianagaram': { te: 'విజయనగరం', hi: 'विजयनगरम' },
  'West Godavari': { te: 'పశ్చిమ గోదావరి', hi: 'पश्चिमी गोदावरी' },
  'YSR Kadapa': { te: 'వైఎస్సార్ కడప', hi: 'वाईएसआर कडपा' },
};

export const MANDAL_VILLAGE_TRANSLATIONS = {
  // Mandals
  'Tenali': { te: 'తెనాలి', hi: 'तेनाली' },
  'Gudivada': { te: 'గుడివాడ', hi: 'गुड़ीवाड़ा' },
  'Nandigama': { te: 'నందిగామ', hi: 'नंदीगामा' },
  'Tirupati (Urban)': { te: 'తిరుపతి (అర్బన్)', hi: 'तिरुपति (शहरी)' },
  'Tirupati Rural': { te: 'తిరుపతి గ్రామీణ', hi: 'तिरुपति ग्रामीण' },
  'Chandragiri': { te: 'చంద్రగిరి', hi: 'चंद्रगिरि' },
  'Srikalahasti': { te: 'శ్రీకాళహస్తి', hi: 'श्रीकालहस्ती' },
  'Vijayawada': { te: 'విజయవాడ', hi: 'विजयवाड़ा' },
  'Machilipatnam': { te: 'మచిలీపట్నం', hi: 'मछलीपट्टनम' },
  'Vuyyuru': { te: 'వుయ్యూరు', hi: 'वुय्यूर' },
  'Guntur Urban': { te: 'గుంటూరు అర్బన్', hi: 'गुंटूर शहरी' },
  'Mangalagiri': { te: 'మంగళగిరి', hi: 'मंगलगिरि' },
  'Amaravati': { te: 'అమరావతి', hi: 'अमरावती' },
  'Amaravathi': { te: 'అమరావతి', hi: 'अमरावती' },
  'Dhone': { te: 'డోన్', hi: 'धोने' },
  'Adoni': { te: 'ఆదోని', hi: 'आदोनी' },
  'Bheemunipatnam': { te: 'భీమునిపట్నం', hi: 'भीमुनिपट्टनम' },
  'Pendurthi': { te: 'పెందుర్తి', hi: 'पेंदुर्थी' },
  'Gajuwaka': { te: 'గాజువాక', hi: 'गाजुवाका' },
  'Rajahmundry': { te: 'రాజమండ్రి', hi: 'राजमुंदरी' },
  'Amalapuram': { te: 'అమలాపురం', hi: 'अमलापुरम' },

  // Villages & Localities
  'Chinaravuru': { te: 'చినరావూరు', hi: 'चिनरावुरु' },
  'Valivarthipadu': { te: 'వలివర్తిపాడు', hi: 'वलिवर्तिपाडु' },
  'Kolakaluru': { te: 'కొలకలూరు', hi: 'कोलकलुरु' },
  'Devipuram': { te: 'దేవిపురం', hi: 'देवीपुरम' },
  'Devipuram Temple': { te: 'దేవిపురం ఆలయం', hi: 'देवीपुरम मंदिर' },
  'Alipiri': { te: 'అలిపిరి', hi: 'अलिपिरी' },
  'Satyanarayana Puram': { te: 'సత్యనారాయణ పురం', hi: 'सत्यनारायण पुरम' },
  'sivalayam raod': { te: 'శివాలయం రోడ్డు', hi: 'शिवालयम रोड' },
  'Andhra Pradesh': { te: 'ఆంధ్రప్రదేశ్', hi: 'आंध्र प्रदेश' },
};

export const OFFICER_DESIGNATION_MAP = {
  'Executive Engineer': { te: 'ఎగ్జిక్యూటివ్ ఇంజనీర్', hi: 'अधिशाषी अभियंता' },
  'Deputy EE': { te: 'డిప్యూటీ ఈఈ', hi: 'उप अधिशाषी अभियंता' },
  'Divisional Engineer': { te: 'డివిజనల్ ఇంజనీర్', hi: 'प्रभागीय अभियंता' },
  'District Panchayat Officer': { te: 'జిల్లా పంచాయతీ అధికారి', hi: 'जिला पंचायत अधिकारी' },
  'District Medical & Health Officer': { te: 'జిల్లా వైద్య & ఆరోగ్య అధికారి (DMHO)', hi: 'जिला चिकित्सा एवं स्वास्थ्य अधिकारी (DMHO)' },
  'District Educational Officer': { te: 'జిల్లా విద్యాశాఖాధికారి (DEO)', hi: 'जिला शिक्षा अधिकारी (DEO)' },
  'Assistant Engineer': { te: 'అసిస్టెంట్ ఇంజనీర్', hi: 'सहायक अभियंता' },
  'Junior Engineer': { te: 'జూనియర్ ఇంజనీర్', hi: 'कनिष्ठ अभियंता' },
  'Mandal Parishad Development Officer': { te: 'మండల పరిషత్ అభివృద్ధి అధికారి (MPDO)', hi: 'मंडल परिषद विकास अधिकारी (MPDO)' },
  'Tahsildar': { te: 'తహశీల్దార్', hi: 'तहसीलदार' },
  'Village Revenue Officer': { te: 'గ్రామ రెవెన్యూ అధికారి (VRO)', hi: 'ग्राम राजस्व अधिकारी (VRO)' },
  'Panchayat Secretary': { te: 'పంచాయతీ కార్యదర్శి', hi: 'पंचायत सचिव' },
};

export const DEPARTMENT_TRANSLATIONS = {
  'Rural Water Supply & Sanitation (RWSS) / Water Resources Department': {
    te: 'గ్రామీణ నీటి సరఫరా & పారిశుధ్య శాఖ (RWSS) / జల వనరుల శాఖ',
    hi: 'ग्रामीण जल आपूर्ति एवं स्वच्छता विभाग (RWSS) / जल संसाधन विभाग',
  },
  'Roads & Buildings (R&B) / Panchayat Raj Engineering Department': {
    te: 'రోడ్లు & భవనాల శాఖ (R&B) / పంచాయతీ రాజ్ ఇంజనీరింగ్ విభాగం',
    hi: 'सड़क एवं भवन विभाग (R&B) / पंचायत राज इंजीनियरिंग विभाग',
  },
  'APSPDCL / Electricity Department': {
    te: 'APSPDCL / విద్యుత్ శాఖ',
    hi: 'APSPDCL / विद्युत विभाग',
  },
  'APSSWMS / Sanitation & Panchayat Raj / Swachha Andhra': {
    te: 'APSSWMS / పారిశుధ్యం & పంచాయతీ రాజ్ / స్వచ్ఛ ఆంధ్ర',
    hi: 'APSSWMS / स्वच्छता एवं पंचायत राज / स्वच्छ आंध्र',
  },
  'Health & Family Welfare Department / National Health Mission': {
    te: 'వైద్య & కుటుంబ సంక్షేమ శాఖ / జాతీయ ఆరోగ్య మిషన్',
    hi: 'स्वास्थ्य एवं परिवार कल्याण विभाग / राष्ट्रीय स्वास्थ्य मिशन',
  },
  'School Education Department / Samagra Shiksha': {
    te: 'పాఠశాల విద్యా శాఖ / సమగ్ర శిక్షా',
    hi: 'स्कूल शिक्षा विभाग / समग्र शिक्षा',
  },
  'Revenue & District Administration / Municipal Administration': {
    te: 'రెవెన్యూ & జిల్లా పరిపాలన / పురపాలక పరిపాలన',
    hi: 'राजस्व एवं जिला प्रशासन / नगर पालिका प्रशासन',
  },
};

export const TEAM_TRANSLATIONS = {
  'Water Resources Emergency Division - Krishna': {
    name: { te: 'జల వనరుల అత్యవసర విభాగం - కృష్ణా', hi: 'जल संसाधन आपातकालीन प्रभाग - कृष्णा' },
    department: { te: 'జల వనరుల శాఖ', hi: 'जल संसाधन विभाग' },
    district: { te: 'కృష్ణా', hi: 'कृष्णा' },
    area: { te: 'విజయవాడ, మచిలీపట్నం, గుడివాడ, వుయ్యూరు', hi: 'विजयवाड़ा, मछलीपट्टनम, गुड़ीवाड़ा, वुय्यूर' },
    officer: { te: 'శ్రీ కె. రమేష్ నాయుడు, ఎగ్జిక్యూటివ్ ఇంజనీర్', hi: 'श्री के. रमेश नायडू, अधिशाषी अभियंता' },
  },
  'Roads & Buildings Rapid Maintenance Unit - Guntur': {
    name: { te: 'రోడ్లు & భవనాల శీఘ్ర నిర్వహణ విభాగం - గుంటూరు', hi: 'सड़क एवं भवन त्वरित रखरखाव इकाई - गुंटूर' },
    department: { te: 'రోడ్లు & భవనాల శాఖ (R&B)', hi: 'सड़क एवं भवन विभाग (R&B)' },
    district: { te: 'గుంటూరు', hi: 'गुंटूर' },
    area: { te: 'గుంటూరు అర్బన్, తెనాలి, మంగళగిరి, అమరావతి', hi: 'गुंटूर शहरी, तेनाली, मंगलगिरि, अमरावती' },
    officer: { te: 'శ్రీ పి. వెంకట సుబ్బయ్య, డిప్యూటీ ఈఈ', hi: 'श्री पी. वेंकट सुब्बैया, उप अधिशाषी अभियंता' },
  },
  'APSPDCL Rural Power Distribution Wing - Tirupati': {
    name: { te: 'APSPDCL గ్రామీణ విద్యుత్ పంపిణీ విభాగం - తిరుపతి', hi: 'APSPDCL ग्रामीण विद्युत वितरण विंग - तिरुपति' },
    department: { te: 'APSPDCL / విద్యుత్ శాఖ', hi: 'APSPDCL / विद्युत विभाग' },
    district: { te: 'తిరుపతి', hi: 'तिरुपति' },
    area: { te: 'తిరుపతి గ్రామీణ, చంద్రగిరి, శ్రీకాళహస్తి', hi: 'तिरुपति ग्रामीण, चंद्रगिरि, श्रीकालहस्ती' },
    officer: { te: 'శ్రీమతి డి. సునీతా దేవి, డివిజనల్ ఇంజనీర్', hi: 'श्रीमती डी. सुनीता देवी, प्रभागीय अभियंता' },
  },
  'Panchayat Raj & Rural Sanitation Task Force - Kurnool': {
    name: { te: 'పంచాయతీ రాజ్ & గ్రామీణ పారిశుధ్య టాస్క్ ఫోర్స్ - కర్నూలు', hi: 'पंचायत राज एवं ग्रामीण स्वच्छता टास्क फोर्स - कुरनूल' },
    department: { te: 'పారిశుధ్యం & పంచాయతీ రాజ్ శాఖ', hi: 'स्वच्छता एवं पंचायत राज विभाग' },
    district: { te: 'కర్నూలు', hi: 'कुरनूल' },
    area: { te: 'కర్నూలు, నంద్యాల, డోన్, ఆదోని మండలాలు', hi: 'कुरनूल, नंद्याल, धोने, आदोनी मंडल' },
    officer: { te: 'శ్రీ ఎం. సోమశేఖర్ రెడ్డి, జిల్లా పంచాయతీ అధికారి', hi: 'श्री एम. सोमशेखर रेड्डी, जिला पंचायत अधिकारी' },
  },
  'District Health & Family Welfare Task Unit - Visakhapatnam': {
    name: { te: 'జిల్లా ఆరోగ్య & కుటుంబ సంక్షేమ టాస్క్ యూనిట్ - విశాఖపట్నం', hi: 'जिला स्वास्थ्य एवं परिवार कल्याण कार्य इकाई - विशाखापत्तनम' },
    department: { te: 'వైద్య & కుటుంబ సంక్షేమ శాఖ', hi: 'स्वास्थ्य एवं परिवार कल्याण विभाग' },
    district: { te: 'విశాఖపట్నం', hi: 'विशाखापत्तनम' },
    area: { te: 'అనకాపల్లి, భీమునిపట్నం, పెందుర్తి, గాజువాక', hi: 'अनकापल्ली, भीमुनिपट्टनम, पेंदुर्थी, गाजुवाका' },
    officer: { te: 'డా. సి. అనసూయ, జిల్లా వైద్య & ఆరోగ్య అధికారి (DMHO)', hi: 'डॉ. सी. अनसूया, जिला चिकित्सा एवं स्वास्थ्य अधिकारी (DMHO)' },
  },
  'Samagra Shiksha Rural Education Wing - East Godavari': {
    name: { te: 'సమగ్ర శిక్షా గ్రామీణ విద్యా విభాగం - తూర్పు గోదావరి', hi: 'समग्र शिक्षा ग्रामीण शिक्षा विंग - पूर्वी गोदावरी' },
    department: { te: 'పాఠశాల విద్యా శాఖ', hi: 'स्कूल शिक्षा विभाग' },
    district: { te: 'తూర్పు గోదావరి', hi: 'पूर्वी गोदावरी' },
    area: { te: 'రాజమండ్రి, కాకినాడ, అమలాపురం మండలాలు', hi: 'राजमुंदरी, काकीनाडा, अमलापुरम मंडल' },
    officer: { te: 'శ్రీ జి. సత్యనారాయణ, జిల్లా విద్యాశాఖాధికారి (DEO)', hi: 'श्री जी. सत्यनारायण, जिला शिक्षा अधिकारी (DEO)' },
  },
};

export const COMPLAINT_DESCRIPTION_TRANSLATIONS = [
  {
    pattern: /potholes.*(main road|near.*school)/i,
    te: 'పాఠశాల సమీపంలోని ప్రధాన రహదారిపై అనేక గుంతలు ఏర్పడి రాకపోకలకు ప్రమాదకరంగా మారాయి.',
    hi: 'स्कूल के पास मुख्य सड़क पर कई गड्ढे बन गए हैं जो आवागमन के लिए खतरनाक साबित हो रहे हैं।'
  },
  {
    pattern: /main village road near panchayat office.*potholes/i,
    te: 'పంచాయతీ కార్యాలయం సమీపంలోని ప్రధాన గ్రామ రహదారిపై గత 2 వారాలుగా పెద్ద గుంతల వల్ల ప్రమాదాలు జరుగుతున్నాయి.',
    hi: 'पंचायत कार्यालय के पास मुख्य ग्रामीण सड़क पर पिछले 2 हफ्तों से बड़े गड्ढों के कारण दुर्घटनाएं हो रही हैं।'
  },
  {
    pattern: /power cuts are frequent.*damaged electrical lines/i,
    te: 'తరచుగా విద్యుత్ కోతలు విధించబడుతున్నాయి మరియు దెబ్బతిన్న విద్యుత్ లైన్ల వల్ల నివాసితులకు తీవ్ర ఇబ్బందులు, అభద్రత ఏర్పడుతున్నాయి.',
    hi: 'बार-बार बिजली कटौती हो रही है, और क्षतिग्रस्त बिजली की लाइनों के कारण क्षेत्र के निवासियों के लिए असुरक्षित स्थितियां उत्पन्न हो रही हैं।'
  },
  {
    pattern: /no drinking water.*(5 days|five days)/i,
    te: 'గత 5 రోజులుగా మా గ్రామంలో తాగునీటి సరఫరా పూర్తిగా నిలిచిపోయింది. ప్రజలు తాగునీటి కోసం తీవ్ర ఇబ్బందులు పడుతున్నారు.',
    hi: 'पिछले 5 दिनों से हमारे गांव में पीने का पानी बिल्कुल नहीं आ रहा है। लोग पीने के पानी के लिए तरस रहे हैं।'
  },
  {
    pattern: /shortage of drinking water.*irregular.*inspect the water supply/i,
    te: 'మా గ్రామంలో తీవ్ర తాగునీటి కొరత ఏర్పడింది. నీటి సరఫరా సక్రమంగా లేదు మరియు కొన్ని ప్రాంతాలకు తగినంత నీరు అందడం లేదు. దైనందిన అవసరాలకు నీరు దొరకక గ్రామస్తులు తీవ్ర ఇబ్బందులు పడుతున్నారు. దయచేసి నీటి సరఫరా వ్యవస్థను పరిశీలించి వెంటనే పునరుద్ధరించండి.',
    hi: 'हमारे गांव में पीने के पानी की भारी कमी है। पानी की आपूर्ति अनियमित है और कुछ क्षेत्रों में पर्याप्त पानी नहीं पहुंच रहा है। दैनिक जरूरतों के लिए पानी प्राप्त करने में ग्रामीणों को कठिनाई हो रही है। कृपया जल आपूर्ति प्रणाली का निरीक्षण करें और नियमित आपूर्ति बहाल करें।'
  },
  {
    pattern: /students face inadequate classrooms.*poor infrastructure.*quality education/i,
    te: 'విద్యార్థులు చాలీచాలని తరగతి గదులు, బోధనా వనరుల కొరత, బలహీనమైన మౌలిక సదుపాయాలు మరియు నాణ్యమైన విద్య లేక తీవ్ర ఇబ్బందులు ఎదుర్కొంటున్నారు.',
    hi: 'छात्र अपर्याप्त कक्षाओं, अपर्याप्त शिक्षण संसाधनों, खराब बुनियादी ढांचे और गुणवत्तापूर्ण शिक्षा तक सीमित पहुंच का सामना कर रहे हैं।'
  }
];

export const AI_PROBLEM_TRANSLATIONS = [
  {
    pattern: /damaged road with severe pothole clusters.*near school/i,
    te: 'పాఠశాల సమీపంలో తీవ్ర గుంతలతో దెబ్బతిన్న ప్రధాన రహదారి',
    hi: 'स्कूल के पास गंभीर गड्ढों के साथ क्षतिग्रस्त मुख्य सड़क'
  },
  {
    pattern: /damaged road with severe pothole clusters.*near public facility/i,
    te: 'ప్రజా సౌకర్యం సమీపంలో తీవ్ర గుంతలతో దెబ్బతిన్న రహదారి',
    hi: 'सार्वजनिक सुविधा के पास गंभीर गड्ढों के साथ क्षतिग्रस्त सड़क'
  },
  {
    pattern: /damaged road with severe pothole clusters/i,
    te: 'తీవ్ర గుంతలతో దెబ్బతిన్న గ్రామీణ రహదారి',
    hi: 'गंभीर गड्ढों के साथ क्षतिग्रस्त ग्रामीण सड़क'
  },
  {
    pattern: /road carriageway waterlogging due to absent or choked stormwater/i,
    te: 'డ్రైనేజీ లేకపోవడం వల్ల రహదారిపై వర్షపు నీరు నిలిచిపోవడం (వాటర్‌లాగింగ్)',
    hi: 'उचित जल निकासी न होने के कारण सड़क पर जलभराव (वाटरलॉगिंग)'
  },
  {
    pattern: /structural distress to cross-drainage culvert/i,
    te: 'క్రాస్-డ్రైనేజీ కల్వర్టు / వంతెన అప్రోచ్‌లో నిర్మాణ పగుళ్లు మరియు ప్రమాదం',
    hi: 'क्रॉस-ड्रेनेज पुलिया / पुल पहुंच मार्ग में संरचनात्मक दरारें एवं जोखिम'
  },
  {
    pattern: /rural roadway surface deterioration/i,
    te: 'గ్రామీణ రహదారి ఉపరితల క్షీణత మరియు రాకపోకలకు తీవ్ర అసౌకర్యం',
    hi: 'ग्रामीण सड़क की सतह का क्षरण और आवागमन में गंभीर बाधा'
  },
  {
    pattern: /frequent unnotified power cuts/i,
    te: 'ముందస్తు సమాచారం లేని తరచు విద్యుత్ కోతలు మరియు ఫీడర్ వైఫల్యం',
    hi: 'लगातार अघोषित बिजली कटौती और फीडर विफलता'
  },
  {
    pattern: /distribution transformer.*breakdown/i,
    te: 'పంపిణీ ట్రాన్స్‌ఫార్మర్ (DTR) బ్రేక్‌డౌన్ మరియు థర్మల్ ఓవర్‌లోడ్ వైఫల్యం',
    hi: 'वितरण ट्रांसफार्मर (DTR) खराबी और थर्मल ओवरलोड विफलता'
  },
  {
    pattern: /distribution transformer overload/i,
    te: 'ట్రాన్స్‌ఫార్మర్ ఓవర్‌లోడ్ మరియు తరచు ట్రిప్ అవ్వడం',
    hi: 'ट्रांसफार्मर ओवरलोड और बार-बार ट्रिपिंग की समस्या'
  },
  {
    pattern: /hazardous sagging high\/low-tension conductors/i,
    te: 'ప్రమాదకరంగా వేలాడుతున్న విద్యుత్ వైర్లు మరియు వంగిన విద్యుత్ స్తంభం',
    hi: 'खतरनाक रूप से लटकते बिजली के तार और झुका हुआ बिजली का खंभा'
  },
  {
    pattern: /chronic low line voltage and severe phase imbalance/i,
    te: 'తీవ్రమైన తక్కువ వోల్టేజ్ మరియు ఫేజ్ అసమతుల్యత సమస్య',
    hi: 'गंभीर लो वोल्टेज और फेज असंतुलन की समस्या'
  },
  {
    pattern: /low voltage tail-end drop/i,
    te: 'చివరి ప్రాంతాలలో తీవ్ర తక్కువ వోల్టేజ్ మరియు ఫేజ్ అసమతుల్యత',
    hi: 'लो वोल्टेज और फेज़ असंतुलन की समस्या'
  },
  {
    pattern: /irregular and disrupted drinking water supply.*(\d+\s*days?)\s*outage/i,
    fn: (match, lang) => {
      const dur = match[1];
      if (lang === 'te') return `అనియమిత తాగునీటి సరఫరా (గత ${dur.replace(/days?/i, 'రోజులుగా')} అంతరాయం)`;
      if (lang === 'hi') return `अनियमित पेयजल आपूर्ति (पिछले ${dur.replace(/days?/i, 'दिनों से')} पूर्ण रुकावट)`;
      return match[0];
    }
  },
  {
    pattern: /irregular and disrupted drinking water supply/i,
    te: 'అనియమిత మరియు అంతరాయం కలిగిన తాగునీటి సరఫరా',
    hi: 'अनियमित एवं बाधित पेयजल आपूर्ति'
  },
  {
    pattern: /school building structural deterioration/i,
    te: 'పాఠశాల భవనం క్షీణత మరియు తరగతి గదుల భద్రతా ప్రమాదం',
    hi: 'स्कूल भवन का संरचनात्मक क्षरण और कक्षा सुरक्षा जोखिम'
  },
  {
    pattern: /pipeline rupture and uncontained potable water leakage/i,
    te: 'పైప్‌లైన్ పగులు మరియు వీధుల్లో నిరంతరం తాగునీరు వృథా కావడం',
    hi: 'पाइपलाइन टूटना और अनियंत्रित पेयजल रिसाव'
  },
  {
    pattern: /potable water quality degradation and suspected biological/i,
    te: 'తాగునీటి నాణ్యత క్షీణత మరియు కలుషిత నీటి సరఫరా అనుమానం',
    hi: 'पेयजल गुणवत्ता में गिरावट और जैविक/रासायनिक संदूषण की आशंका'
  },
  {
    pattern: /borewell pumping machinery failure/i,
    te: 'బోర్‌వెల్ మోటారు వైఫల్యం మరియు భూగర్భ జలాల ఎత్తిపోత నిలిచిపోవడం',
    hi: 'बोरवेल पंपिंग मशीनरी विफलता और भूजल निष्कर्षण में रुकावट'
  },
  {
    pattern: /hydraulic pressure deficit/i,
    te: 'తక్కువ నీటి పీడనం మరియు చివరి కుళాయిలకు నీరు అందకపోవడం',
    hi: 'हाइड्रोलिक दबाव की कमी और अंतिम छोर तक पानी न पहुंचना'
  },
  {
    pattern: /clogged masonry drainage channel with open sewage overflow/i,
    te: 'పూడికతో మూసుకుపోయిన డ్రైనేజీ మరియు వీధుల్లో మురుగునీరు పొంగిపొర్లడం',
    hi: 'बंद नाली और सड़कों पर गंदे पानी का ओवरफ्लो'
  },
  {
    pattern: /open drainage overflow/i,
    te: 'ఓపెన్ డ్రైనేజీ పొంగిపొర్లడం మరియు వీధుల్లో మురుగు నిల్వ',
    hi: 'खुली नाली का ओवरफ्लो और सड़कों पर गंदे पानी का ठहराव'
  },
  {
    pattern: /unregulated municipal solid waste accumulation/i,
    te: 'చెత్త సేకరించకపోవడం మరియు బహిరంగ ప్రదేశాలలో పేరుకుపోయిన చెత్త దిబ్బ',
    hi: 'कचरा संग्रहण न होना और सार्वजनिक स्थानों पर कचरे का खुला ढेर'
  },
  {
    pattern: /uncollected solid waste accumulation/i,
    te: 'చెత్త సేకరించకపోవడం మరియు బహిరంగ ప్రదేశాలలో చెత్త నిల్వలు',
    hi: 'कचरा संग्रहण न होना और सार्वजनिक स्थानों पर कचरे का जमाव'
  },
  {
    pattern: /primary health centre.*absenteeism/i,
    te: 'ప్రాథమిక ఆరోగ్య కేంద్రం (PHC) వైద్యులు మరియు సిబ్బంది గైర్హాజరీ',
    hi: 'प्राथमिक स्वास्थ्य केंद्र (PHC) चिकित्सा अधिकारी और स्टाफ की अनुपस्थिति'
  },
  {
    pattern: /shortage of essential life-saving medicines/i,
    te: 'ప్రాథమిక ఆరోగ్య కేంద్రంలో అత్యవసర జీవరక్షక మందుల కొరత',
    hi: 'प्राथमिक स्वास्थ्य केंद्र में आवश्यक जीवनरक्षक दवाओं की भारी कमी'
  },
  {
    pattern: /deficient school sanitation and student drinking water/i,
    te: 'పాఠశాలలో మరుగుదొడ్ల నిర్వహణ లోపం మరియు తాగునీటి కొరత',
    hi: 'स्कूल में स्वच्छता सुविधाओं की कमी और छात्रों के लिए पीने के पानी का अभाव'
  },
  {
    pattern: /civic infrastructure grievance:\s*(.*)/i,
    fn: (match, lang) => {
      const snippet = match[1] || '';
      if (lang === 'te') return `పౌర మౌలిక సదుపాయాల సమస్య: ${snippet}`;
      if (lang === 'hi') return `नागरिक बुनियादी ढांचा समस्या: ${snippet}`;
      return match[0];
    }
  }
];

export const AI_ANALYSIS_TRANSLATIONS = [
  {
    pattern: /road surface in (.*?) has disintegrated.*dangerous potholes/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లో రహదారి పైభాగపు తారు పొర పూర్తిగా క్షీణించి, తీవ్రమైన గుంతలు మరియు పగుళ్లు ఏర్పడ్డాయి. ఈ పరిస్థితి వాహనదారులకు, ముఖ్యంగా విద్యార్థులు, సైక్లిస్టులు మరియు ద్విచక్ర వాహనదారులకు తీవ్ర ప్రమాదకరంగా మారింది.`;
      if (lang === 'hi') return `${loc} में सड़क की ऊपरी परत पूरी तरह टूट चुकी है और गहरे गड्ढे बन गए हैं। यह स्थिति यात्रियों, विशेष रूप से छात्रों, साइकिल चालकों और दोपहिया वाहन चालकों के लिए गंभीर दुर्घटना जोखिम पैदा कर रही है।`;
      return match[0];
    }
  },
  {
    pattern: /community in (.*?) is experiencing an acute water supply breakdown(?: lasting (.*?))?\./i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      const dur = match[2];
      if (lang === 'te') {
        const durStr = dur ? ` (${dur.replace(/days?/i, 'రోజులుగా')} కొనసాగుతున్న)` : '';
        return `${loc} లోని ప్రజలు తీవ్ర తాగునీటి సరఫరా అంతరాయాన్ని${durStr} ఎదుర్కొంటున్నారు. షెడ్యూల్ ప్రకారం నీటి సరఫరా నిలిచిపోవడంతో గృహావసరాలకు తీవ్ర ఇబ్బందులు ఏర్పడి, కుటుంబాలు ఖరీదైన ప్రైవేట్ వనరులపై ఆధారపడాల్సి వస్తోంది.`;
      }
      if (lang === 'hi') {
        const durStr = dur ? ` (${dur.replace(/days?/i, 'दिनों से')} जारी)` : '';
        return `${loc} के समुदाय को गंभीर पेयजल आपूर्ति संकट${durStr} का सामना करना पड़ रहा है। निर्धारित जलापूर्ति बंद होने से परिवारों को भारी कठिनाई हो रही है और वे महंगे निजी स्रोतों पर निर्भर हैं।`;
      }
      return match[0];
    }
  },
  {
    pattern: /area in (.*?) is facing recurring electrical outages/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} ప్రాంతంలో ముందస్తు సమాచారం లేకుండా తరచుగా విద్యుత్ కోతలు విధించబడుతున్నాయి. లైన్ లోపాలు లేదా ఫీడర్ ట్రిప్పింగ్ వల్ల వ్యవసాయం మరియు రోజువారీ పనులకు తీవ్ర ఆటంకం కలుగుతోంది.`;
      if (lang === 'hi') return `${loc} क्षेत्र में बिना पूर्व सूचना के बार-बार बिजली गुल होने की समस्या आ रही है। लाइन फॉल्ट या फीडर ट्रिपिंग से कृषि, घरेलू और वाणिज्यिक जीवन बाधित हो रहा है।`;
      return match[0];
    }
  },
  {
    pattern: /water seepage, ceiling plaster detachment, or structural cracks in the school building in (.*?) present grave physical safety risks/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లోని పాఠశాల భవనం పైకప్పు నుండి నీరు కారడం, పెచ్చులూడడం మరియు గోడలలో పగుళ్లు విద్యార్థులు మరియు ఉపాధ్యాయుల ప్రాణాలకు తీవ్ర భద్రతా ప్రమాదాన్ని కలిగిస్తున్నాయి, బోధన సజావుగా సాగడం లేదు.`;
      if (lang === 'hi') return `${loc} में स्कूल भवन की छत से पानी का रिसाव, प्लास्टर का गिरना और दीवारों में दरारें छात्रों और शिक्षकों के लिए गंभीर सुरक्षा जोखिम पैदा कर रही हैं और कक्षा शिक्षण बाधित हो रहा है।`;
      return match[0];
    }
  },
  {
    pattern: /physical rupture in the drinking water distribution conduit in (.*?) is discharging/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లోని తాగునీటి పంపిణీ పైప్‌లైన్ పగిలిపోవడం వల్ల శుద్ధి చేసిన తాగునీరు వీధుల్లోకి వృథాగా ప్రవహిస్తోంది. దీనివల్ల నీటి పీడనం పడిపోయి ఇళ్లకు నీరు అందకపోవడమే కాకుండా, మురుగునీరు లైన్లలోకి చేరే ప్రమాదం ఉంది.`;
      if (lang === 'hi') return `${loc} में पेयजल वितरण पाइपलाइन टूटने से शुद्ध पेयजल सड़कों पर बह रहा है। इस रिसाव से नेटवर्क में दबाव घट गया है, जिससे घरों को जलापूर्ति नहीं मिल पा रही है और गंदा पानी पाइप में घुसने का जोखिम है।`;
      return match[0];
    }
  },
  {
    pattern: /residents in (.*?) are receiving discolored or foul-smelling water/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లోని నివాసితులకు కలుషితమైన లేదా దుర్వాసనతో కూడిన నీరు అందుతోంది. డ్రైనేజీ లేదా వర్షపు నీరు తాగునీటి లైన్లలోకి చేరడం వల్ల ఇది ప్రజా ఆరోగ్య అత్యవసర పరిస్థితిని సృష్టిస్తోంది.`;
      if (lang === 'hi') return `${loc} के निवासियों को बदबूदार और दूषित पानी मिल रहा है, जो यह दर्शाता है कि सीवेज का पानी पीने के पानी की लाइन में मिल रहा है। यह एक गंभीर सामुदायिक स्वास्थ्य आपातकाल है।`;
      return match[0];
    }
  },
  {
    pattern: /primary groundwater extraction equipment serving (.*?) is inoperable/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} కు సేవలందిస్తున్న ప్రాథమిక భూగర్భ జలాల ఎత్తిపోత మోటారు కాలిపోవడం వల్ల పనిచేయడం లేదు. దీనివల్ల స్థానిక ప్రజలు నీటి కోసం తీవ్ర ఇబ్బందులు పడుతున్నారు.`;
      if (lang === 'hi') return `${loc} में प्राथमिक भूजल निष्कर्षण उपकरण मोटर खराब होने के कारण बंद पड़ा है, जिससे स्थानीय समुदाय पानी से वंचित हो गया है।`;
      return match[0];
    }
  },
  {
    pattern: /households in (.*?) are suffering from severely depleted water pressure/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లోని గృహాలకు నీటి పీడనం చాలా తక్కువగా ఉంది. పైపుల్లో పూడిక పేరుకుపోవడం లేదా పై ప్రాంతాల్లో అనధికారిక మోటార్లు బిగించడం వల్ల చివరి ఇళ్లకు నీరు అందడం లేదు.`;
      if (lang === 'hi') return `${loc} के परिवारों को अत्यधिक कम पानी के दबाव का सामना करना पड़ रहा है। पाइपों में रुकावट या अवैध मोटर सक्शन के कारण अंतिम छोर तक पानी नहीं पहुंच पा रहा है।`;
      return match[0];
    }
  },
  {
    pattern: /accumulation of stagnant runoff water across the road in (.*?) submerges the carriageway/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లో రోడ్డుపై వర్షపు నీరు నిలిచిపోయి రహదారి మునిగిపోయింది. నిలిచిన నీరు తారును బలహీనపరిచి గుంతలు సృష్టించడమే కాకుండా, ప్రజలు సురక్షితంగా వెళ్లడానికి ఆటంకంగా మారింది.`;
      if (lang === 'hi') return `${loc} में सड़क पर ठहरा हुआ बारिश का पानी मार्ग को जलमग्न कर रहा है। खड़े पानी से डामर कमजोर होकर उखड़ रहा है और पैदल व दोपहिया वाहनों को खतरनाक मोड़ों से जाना पड़ रहा है।`;
      return match[0];
    }
  },
  {
    pattern: /scouring of foundation soil or structural cracking of culvert abutments in (.*?) poses/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లోని కల్వర్టు పునాది మట్టి కొట్టుకుపోవడం లేదా నిర్మాణ పగుళ్లు తీవ్ర భద్రతా ప్రమాదాన్ని కలిగిస్తున్నాయి. భారీ వాహనాలు వెళితే రోడ్డు కూలిపోయే ప్రమాదం ఉంది.`;
      if (lang === 'hi') return `${loc} में पुलिया की नींव की मिट्टी बह जाना अथवा संरचनात्मक दरारें आना गंभीर सुरक्षा खतरा है। भारी वाहनों की आवाजाही से सड़क अचानक धंस सकती है।`;
      return match[0];
    }
  },
  {
    pattern: /roadway connecting (.*?) is significantly degraded/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} ను కలిపే రహదారి తీవ్రంగా క్షీణించి, రోజువారీ రాకపోకలు, అంబులెన్స్ సేవలు మరియు వ్యవసాయ ఉత్పత్తుల రవాణాకు తీవ్ర ఆటంకంగా మారింది.`;
      if (lang === 'hi') return `${loc} को जोड़ने वाली सड़क अत्यधिक खराब हो चुकी है, जिससे दैनिक आवागमन, एम्बुलेंस प्रतिक्रिया और कृषि परिवहन बाधित हो रहा है।`;
      return match[0];
    }
  },
  {
    pattern: /local distribution transformer serving (.*?) has failed/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} కు విద్యుత్ అందించే స్థానిక పంపిణీ ట్రాన్స్‌ఫార్మర్ ఓవర్‌లోడ్ వల్ల పాడైపోయింది. విద్యుత్ సరఫరా నిలిచిపోవడంతో పాటు అగ్నిప్రమాద ప్రమాదం ఉంది.`;
      if (lang === 'hi') return `${loc} में विद्युत आपूर्ति करने वाला स्थानीय वितरण ट्रांसफार्मर ओवरलोड के कारण खराब हो गया है। बिजली गुल होने के साथ आग लगने का खतरा है।`;
      return match[0];
    }
  },
  {
    pattern: /overhead electrical conductors in (.*?) are dangling dangerously/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లోని విద్యుత్ వైర్లు ప్రమాదకరంగా నేలకు వేలాడుతున్నాయి లేదా వంగిన స్తంభాలపై ఉన్నాయి. ఇది పాదచారులకు, పశువులకు విద్యుత్ షాక్ ప్రమాదాన్ని కలిగిస్తోంది.`;
      if (lang === 'hi') return `${loc} में ओवरहेड बिजली के तार जमीन के अत्यधिक करीब लटक रहे हैं या झुके खंभों पर टिके हैं। इससे राहगीरों और मवेशियों को करंट लगने का जानलेवा खतरा है।`;
      return match[0];
    }
  },
  {
    pattern: /excessive length of the low-tension.*in (.*?) causes crippling voltage drop/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లో LT లైన్ పొడవు ఎక్కువగా ఉండటం వల్ల తీవ్ర వోల్టేజ్ డ్రాప్ ఏర్పడుతోంది. గృహోపకరణాలు పనిచేయడం లేదు, మోటార్లు కాలిపోతున్నాయి.`;
      if (lang === 'hi') return `${loc} में लो-टेंशन लाइन की अत्यधिक लंबाई के कारण भारी वोल्टेज गिरावट हो रही है। घरेलू उपकरण नहीं चल पा रहे हैं और मोटरें जल रही हैं।`;
      return match[0];
    }
  },
  {
    pattern: /silt buildup and non-biodegradable debris have choked.*in (.*?)[,.]/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లో పూడిక మరియు ప్లాస్టిక్ వ్యర్థాలు పేరుకుపోయి డ్రైనేజీ ప్రవాహం నిలిచిపోయింది, మురుగునీరు వీధుల్లోకి పొంగుతోంది. ఇది దుర్వాసన మరియు దోమల వ్యాప్తికి కారణమవుతోంది.`;
      if (lang === 'hi') return `${loc} में गाद और प्लास्टिक कचरा जमा होने से नाली का बहाव बंद हो गया है और गंदा पानी गलियों में बह रहा है। इससे बदबू और मच्छरजनित बीमारियां बढ़ रही हैं।`;
      return match[0];
    }
  },
  {
    pattern: /irregular collection in (.*?) has allowed waste to pile up/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లో చెత్త సేకరించకపోవడం వల్ల బహిరంగ ప్రదేశాలలో పెద్ద ఎత్తున చెత్త పేరుకుపోయింది. ఇది పశువులను ఆకర్షిస్తూ పరిసరాలను కాలుష్యం చేస్తోంది.`;
      if (lang === 'hi') return `${loc} में कचरा संग्रहण न होने से खुले में कचरे का ढेर लग गया है। इससे आवारा पशु इकट्ठे हो रहे हैं और दुर्गंध व प्रदूषण फैल रहा है।`;
      return match[0];
    }
  },
  {
    pattern: /absence of qualified medical staff during operational hours in (.*?) leaves rural patients/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లోని ప్రాథమిక ఆరోగ్య కేంద్రంలో పనివేళల్లో అర్హత కలిగిన వైద్య సిబ్బంది లేకపోవడం వల్ల రోగులు, గర్భిణీలు ప్రాథమిక చికిత్స అందక ఇబ్బందులు పడుతున్నారు.`;
      if (lang === 'hi') return `${loc} में स्वास्थ्य केंद्र के कामकाजी घंटों में डॉक्टरों की अनुपस्थिति के कारण ग्रामीण मरीजों और गर्भवती महिलाओं को समय पर प्राथमिक चिकित्सा नहीं मिल पा रही है।`;
      return match[0];
    }
  },
  {
    pattern: /stockout of vital medications.*in (.*?) compels low-income citizens/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లోని ఆరోగ్య కేంద్రంలో అత్యవసర జీవరక్షక మందులు అందుబాటులో లేకపోవడం వల్ల నిరుపేద ప్రజలు బయట ప్రైవేట్ మెడికల్ షాపుల్లో కొనుగోలు చేయాల్సి వస్తోంది.`;
      if (lang === 'hi') return `${loc} के स्वास्थ्य केंद्र में जरूरी जीवनरक्षक दवाएं खत्म हो जाने से गरीब नागरिकों को निजी दवा दुकानों से महंगी दवाएं खरीदने के लिए मजबूर होना पड़ रहा है।`;
      return match[0];
    }
  },
  {
    pattern: /non-functional student restrooms or lack of clean drinking water at the school in (.*?) impairs/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లోని పాఠశాలలో మరుగుదొడ్లు పనిచేయకపోవడం లేదా పరిశుభ్రమైన తాగునీరు లేకపోవడం వల్ల విద్యార్థుల పరిశుభ్రత మరియు హాజరుపై తీవ్ర ప్రభావం పడుతోంది.`;
      if (lang === 'hi') return `${loc} के स्कूल में शौचालयों की अनुपलब्धता अथवा स्वच्छ पेयजल का अभाव छात्रों के स्वास्थ्य और उपस्थिति को गंभीर रूप से प्रभावित कर रहा है।`;
      return match[0];
    }
  },
  {
    pattern: /citizens in (.*?) report civic distress regarding:\s*"(.*?)"/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      const grievance = match[2];
      if (lang === 'te') return `${loc} లోని ప్రజలు పౌర సమస్యను నివేదించారు: "${grievance}". ఈ పరిస్థితి స్థానిక ప్రజా భద్రత మరియు సాధారణ కార్యకలాపాలకు ఆటంకం కలిగిస్తోంది.`;
      if (lang === 'hi') return `${loc} के नागरिकों ने समस्या दर्ज कराई है: "${grievance}". यह स्थिति सार्वजनिक सुरक्षा और दैनिक गतिविधियों में बाधा उत्पन्न कर रही है।`;
      return match[0];
    }
  }
];

export const AI_SOLUTION_TRANSLATIONS = [
  {
    pattern: /execute mechanical road patching.*square-cut.*emulsion tack coat/i,
    te: 'మెకానికల్ రోడ్ ప్యాచింగ్ చేపట్టండి: గుంతల అంచులను నిలువుగా కత్తిరించి శుభ్రం చేయండి, ఎమల్షన్ టాక్ కోటు వేయండి, గ్రేడెడ్ అగ్రిగేట్‌తో నింపండి మరియు దీర్ఘకాలిక మన్నిక కోసం వైబ్రేటరీ రోలర్‌తో డెన్స్ బిటుమినస్ మెకాడమ్ (DBM) ను గట్టిగా రోల్ చేయండి.',
    hi: 'मैकेनिकल रोड पैचिंग करें: गड्ढों के किनारों को सीधा काटकर साफ करें, इमल्शन टैक कोट लगाएं, ग्रेडेड गिट्टी भरें और लंबे समय तक टिकाऊ रहने के लिए वाइब्रेटरी रोलर से सघन बिटुमिनस कंक्रीट दबाएं।'
  },
  {
    pattern: /construct roadside reinforced concrete open drains.*camber/i,
    te: 'తగిన వాలుతో రోడ్డు పక్కన రీఇన్‌ఫోర్స్డ్ కాంక్రీట్ కాలువలను నిర్మించండి, రోడ్డు మధ్యలో 2.5% కేంబర్ వాలును పునరుద్ధరించండి మరియు లోతట్టు రోడ్డును వరద స్థాయి కంటే ఎత్తుకు లేపండి.',
    hi: 'उचित ढलान के साथ सड़क किनारे पक्की कंक्रीट नालियों का निर्माण करें, सड़क के कैम्बर को 2.5% तक ठीक करें और निचले हिस्से को जलभराव स्तर से ऊंचा उठाएं।'
  },
  {
    pattern: /engage district structural engineering specialists.*rcc box culvert/i,
    te: 'జిల్లా స్ట్రక్చరల్ ఇంజనీరింగ్ నిపుణులను సంప్రదించి, M30 కాంక్రీట్‌తో వింగ్ వాల్స్‌ను పునర్నిర్మించండి మరియు బలమైన RCC బాక్స్ కల్వర్టు విభాగాలను ఏర్పాటు చేయండి.',
    hi: 'जिला संरचनात्मक इंजीनियरिंग विशेषज्ञों को शामिल करें, M30 कंक्रीट से क्षतिग्रस्त दीवारों का पुनर्निर्माण करें और आरसीसी बॉक्स पुलिया स्थापित करें।'
  },
  {
    pattern: /regrade the road surface, apply a crushed stone base course.*20mm premix bitumen/i,
    te: 'రహదారి ఉపరితలాన్ని చదును చేసి, క్రష్డ్ స్టోన్ బేస్ (WBM) వేసి, గ్రామీణ రోడ్ల అభివృద్ధి పథకం కింద 20mm ప్రీమిక్స్ తారు కార్పెట్ వేయండి.',
    hi: 'सड़क की सतह को समतल करें, गिट्टी का बेस (WBM) बिछाएं और ग्रामीण सड़क योजना के तहत 20 मिमी प्रीमिक्स डामर कारपेट बिछाएं।'
  },
  {
    pattern: /isolate the ruptured segment using sluice isolating valves.*hdpe\/gi replacement sleeve/i,
    te: 'ఐసోలేషన్ వాల్వ్‌ల ద్వారా పగిలిన భాగాన్ని వేరు చేయండి, తవ్వి దెబ్బతిన్న పైపును తొలగించండి, ప్రెజర్-రేటెడ్ HDPE/GI స్లీవ్‌ను బిగించండి మరియు లైన్‌ను క్లోరినేషన్‌తో శుద్ధి చేసి సరఫరాను పునరుద్ధరించండి.',
    hi: 'आइसोलेटिंग वाल्व से टूटे पाइप सेक्शन को अलग करें, खुदाई कर क्षतिग्रस्त भाग को निकालें, नए एचडीपीई/जीआई स्लीव को जोड़ों के साथ कसें और कीटाणुरहित कर पानी चालू करें।'
  },
  {
    pattern: /collect immediate water samples for bacteriological.*super-chlorinate/i,
    te: 'వెంటనే నీటి నమూనాలను ల్యాబ్ పరీక్షకు పంపండి. ఓవర్‌హెడ్ రిజర్వాయర్ (OHSR) ను 2.0 ppm క్లోరిన్‌తో సూపర్-క్లోరినేషన్ చేయండి, మురుగునీరు చేరే ప్రదేశాలను గుర్తించి పైప్‌లైన్ కీళ్లను సరిచేయండి.',
    hi: 'तत्काल बैक्टीरियोलॉजिकल जांच के लिए पानी के नमूने लें। जलाशय का सुपर-क्लोरीनीकरण करें, पाइपलाइन में दूषित पानी के प्रवेश बिंदुओं का पता लगाएं और जोड़ों की मरम्मत करें।'
  },
  {
    pattern: /execute insulation resistance \(megger\) diagnostics on the submersible pump/i,
    te: 'సబ్‌మెర్సిబుల్ పంపుపై మెగ్గర్ ఇన్సులేషన్ పరీక్ష నిర్వహించండి, పాడైన కంట్రోల్ ప్యానెల్/కెపాసిటర్లను మార్చండి మరియు భూగర్భ నీటిమట్టం తగ్గితే పంప్ పైపులను కిందకు దించండి.',
    hi: 'सबमर्सिबल पंप पर मेगर इंसुलेशन जांच करें, क्षतिग्रस्त कंट्रोल पैनल/कैपेसिटर बदलें और यदि जलस्तर गिर गया हो तो पंप पाइप असेंबली को और नीचे करें।'
  },
  {
    pattern: /regulate zonal control valves to balance pressure.*inline pressure booster/i,
    te: 'అన్ని వార్డులకు సమాన పీడనం అందేలా జోనల్ కంట్రోల్ వాల్వ్‌లను నియంత్రించండి, ఎత్తైన ప్రాంతాల కోసం ఆటోమేటిక్ ఇన్-లైన్ బూస్టర్ పంపును అమర్చండి మరియు ఫీడర్ పైపుల్లో పూడికను తొలగించండి.',
    hi: 'सभी वार्डों में दबाव संतुलित करने के लिए जोनल वाल्व समायोजित करें, ऊंचाई वाले क्षेत्रों के लिए स्वचालित बूस्टर पंप लगाएं और मुख्य पाइपलाइनों से गाद साफ करें।'
  },
  {
    pattern: /audit bulk feeder water transmission logs.*telemetry/i,
    te: 'బల్క్ ఫీడర్ నీటి ప్రసార లాగ్‌లను ఆడిట్ చేయండి, సరఫరా లోపాలను సరిదిద్దండి, ఫీడర్ షెడ్యూల్‌ను క్రమబద్ధీకరించండి మరియు స్థానిక జలాశయంలో ఆటోమేటెడ్ టెలిమెట్రీ పర్యవేక్షణను ఏర్పాటు చేయండి.',
    hi: 'थोक फीडर जल संचरण लॉग का ऑडिट करें, पाइपलाइन आपूर्ति की कमियों को दूर करें, फीडर समय सारिणी को अनुकूलित करें और जलाशय पर स्वचालित टेलीमेट्री निगरानी स्थापित करें।'
  },
  {
    pattern: /perform insulation resistance testing, replace the burnt distribution transformer/i,
    te: 'ఇన్సులేషన్ రెసిస్టెన్స్ పరీక్ష నిర్వహించండి, కాలిపోయిన ట్రాన్స్‌ఫార్మర్ స్థానంలో APSPDCL బఫర్ స్టాక్ నుండి కొత్త యూనిట్‌ను బిగించండి, లోడ్‌ను బ్యాలెన్స్ చేయండి మరియు లైట్నింగ్ అరెస్టర్లను అమర్చండి.',
    hi: 'इंसुलेशन जांच करें, जले हुए ट्रांसफार्मर को विद्युत विभाग के बफर स्टॉक से बदलें, सभी फेजों पर लोड संतुलित करें और उचित तड़ित चालक स्थापित करें।'
  },
  {
    pattern: /erect new 8-meter pre-stressed cement concrete \(pscc\) poles/i,
    te: 'కాంక్రీట్ పునాదితో కొత్త 8-మీటర్ల PSCC స్తంభాలను నిర్మించండి, రోడ్లపై కనీసం 5.5 మీటర్ల ఎత్తు ఉండేలా వైర్లను లాగి బిగించండి మరియు అడ్డుగా ఉన్న చెట్ల కొమ్మలను తొలగించండి.',
    hi: 'कंक्रीट की नींव के साथ नए 8-मीटर पीएससीसी खंभे लगाएं, सड़क पर न्यूनतम 5.5 मीटर क्लीयरेंस सुनिश्चित करते हुए तारों को खींचें और शाखाओं की छंटाई करें।'
  },
  {
    pattern: /bifurcate the long lt circuit, erect an intermediate 25 kva distribution transformer/i,
    te: 'సుదీర్ఘమైన LT సర్క్యూట్‌ను విభజించండి, లోడ్ కేంద్రం సమీపంలో కొత్త 25 kVA ట్రాన్స్‌ఫార్మర్‌ను ఏర్పాటు చేయండి మరియు నష్టాలను తగ్గించడానికి ఏరియల్ బంచ్డ్ కేబుల్స్ (ABC) వేయండి.',
    hi: 'लंबे एलटी सर्किट को विभाजित करें, लोड सेंटर के पास एक नया 25 kVA ट्रांसफार्मर स्थापित करें और बिजली हानि कम करने के लिए एरियल बंच्ड केबल (ABC) लगाएं।'
  },
  {
    pattern: /conduct comprehensive foot-patrol thermal imaging of the 11kv feeder line/i,
    te: '11kV ఫీడర్ లైన్ వెంట థర్మల్ ఇమేజింగ్ పెట్రోలింగ్ నిర్వహించండి, లైన్ వెంట చెట్ల కొమ్మలను తొలగించండి, పగిలిన ఇన్సులేటర్లను మార్చండి మరియు ఆటో-రీక్లోజర్లను సర్వీస్ చేయండి.',
    hi: '11kV फीडर लाइन की थर्मल इमेजिंग गश्त करें, रास्ते से पेड़ों की छंटाई करें, खराब इंसुलेटर बदलें और सबस्टेशन पर ऑटो-रीक्लोजर की सर्विसिंग करें।'
  },
  {
    pattern: /conduct mechanical desilting of the blocked drain section.*suction-cum-jetting/i,
    te: 'సక్షన్-జెట్టింగ్ యంత్రాల ద్వారా డ్రైనేజీ పూడికను మెకానికల్‌గా తొలగించండి, దెబ్బతిన్న కాంక్రీట్ స్లాబ్‌లను బాగుచేయండి మరియు వ్యర్థాలను నిరోధించడానికి కల్వర్టు ప్రవేశాల వద్ద మెష్‌లను అమర్చండి.',
    hi: 'सक्शन-जेटिंग मशीनों से नाली की गाद निकालें, क्षतिग्रस्त कंक्रीट स्लैब की मरम्मत करें और कचरा रोकने के लिए पुलिया के मुहाने पर मजबूत जाली लगाएं।'
  },
  {
    pattern: /institute regular daily door-to-door segregated waste collection under clean andhra pradesh/i,
    te: 'క్లీన్ ఆంధ్రప్రదేశ్ (CLAP) కింద ప్రతిరోజూ ఇంటింటికీ వెళ్లి తడి-పొడి చెత్త సేకరణ చేపట్టండి, మూతలతో కూడిన కమ్యూనిటీ డబ్బాలను ఏర్పాటు చేయండి మరియు ఘన వ్యర్థాల ప్రాసెసింగ్ కేంద్రానికి తరలించండి.',
    hi: 'स्वच्छ आंध्र प्रदेश (CLAP) के तहत प्रतिदिन घर-घर से सूखा व गीला कचरा अलग एकत्र करें, ढक्कनयुक्त डिब्बे लगाएं और कचरा प्रसंस्करण केंद्र भेजें।'
  },
  {
    pattern: /enforce biometric attendance linked to the district medical & health officer/i,
    te: 'DM&HO డ్యాష్‌బోర్డుతో అనుసంధానించబడిన బయోమెట్రిక్ హాజరును కచ్చితంగా అమలు చేయండి, రొటేషనల్ మెడికల్ ఆఫీసర్ సేవలను అందించండి మరియు విలేజ్ హెల్త్ క్లినిక్‌లో టెలి-మెడిసిన్ సేవలను బలోపేతం చేయండి.',
    hi: 'DM&HO डैशबोर्ड से जुड़ी बायोमेट्रिक उपस्थिति को कड़ाई से लागू करें, डॉक्टरों की रोटेशन ड्यूटी लगाएं और टेली-मेडिसिन परामर्श केंद्र को मजबूत करें।'
  },
  {
    pattern: /audit the apmsidc online drug inventory portal/i,
    te: 'APMSIDC ఆన్‌లైన్ ఔషధ పోర్టల్‌ను ఆడిట్ చేయండి, హెల్త్ సెంటర్ సేఫ్టీ స్టాక్ పరిమితిని 30% పెంచండి మరియు మందులు అయిపోకముందే ఆటోమేటిక్ రీ-ఆర్డర్ ట్రిగ్గర్లను ఏర్పాటు చేయండి.',
    hi: 'APMSIDC ऑनलाइन दवा इन्वेंट्री का ऑडिट करें, स्वास्थ्य केंद्र के बफर स्टॉक को 30% बढ़ाएं और दवाएं खत्म होने से पहले स्वचालित री-ऑर्डर चालू करें।'
  },
  {
    pattern: /sanction urgent structural rehabilitation under mana badi nadu-nedu/i,
    te: 'మన బడి నాడు-నేడు ఫేజ్-II కింద తక్షణ నిర్మాణ పునరుద్ధరణను మంజూరు చేయండి, పైకప్పు స్లాబ్‌పై ఎలాస్టోమెరిక్ రసాయన వాటర్‌ప్రూఫింగ్ వేయండి మరియు దెబ్బతిన్న గోడలకు రీ-ప్లాస్టరింగ్ చేయించండి.',
    hi: 'मन बाड़ी नाडु-नेडू चरण-II के तहत तत्काल संरचनात्मक मरम्मत को मंजूरी दें, छत की स्लैब पर वाटरप्रूफिंग लगाएं और क्षतिग्रस्त दीवारों पर पुनः प्लास्टर करें।'
  },
  {
    pattern: /install an automated overhead water storage system.*sanitation caretaker/i,
    te: 'ఆటోమేటెడ్ ఓవర్‌హెడ్ వాటర్ స్టోరేజీ సిస్టమ్‌ను అమర్చండి, దెబ్బతిన్న కుళాయిలను మార్చండి, అన్ని వాష్‌రూమ్‌లకు నిరంతర నీటి సరఫరాను కల్పించండి మరియు రోజువారీ శానిటేషన్ కేర్‌టేకర్‌ను నియమించండి.',
    hi: 'स्वचालित ओवरहेड जल भंडारण प्रणाली स्थापित करें, टूटे नलों को बदलें, सभी शौचालयों में निरंतर पानी की लाइन जोड़ें और नियमित सफाईकर्मी की व्यवस्था करें।'
  },
  {
    pattern: /conduct joint field verification by the mandal revenue officer/i,
    te: 'మండల రెవెన్యూ అధికారి (MRO) మరియు ఇంజనీర్ల ద్వారా ఉమ్మడి క్షేత్రస్థాయి పరిశీలన జరిపి, అధికార పరిధిని నిర్ణయించి, గ్రామ పంచాయతీ సహకారంతో పరిష్కార చర్యలను చేపట్టండి.',
    hi: 'मंडल राजस्व अधिकारी (MRO) और नगर अभियंताओं द्वारा संयुक्त स्थलीय जांच कराएं और स्थानीय अधिकारियों के समन्वय से सुधारात्मक कार्रवाई करें।'
  }
];

export const AI_ACTION_TRANSLATIONS = [
  {
    pattern: /shut off the upstream control valve immediately.*rapid-response plumbing/i,
    te: 'నీరు వృథా కాకుండా తక్షణమే కంట్రోల్ వాల్వ్‌ను మూసివేయండి మరియు డివాటరింగ్ పంప్, పైప్ రిపేర్ క్లాంపులతో కూడిన అత్యవసర ప్లంబింగ్ బృందాన్ని మోహరించండి.',
    hi: 'पानी की बर्बादी रोकने के लिए तुरंत मुख्य वाल्व बंद करें और पंप व पाइप रिपेयर क्लैंप के साथ त्वरित प्रतिक्रिया प्लंबिंग टीम को रवाना करें।'
  },
  {
    pattern: /issue an immediate emergency boil-water advisory to all residents in (.*?)[,.]/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లోని ప్రజలకు వెంటనే నీటిని కాచి చల్లార్చి తాగాలని అత్యవసర సలహా జారీ చేయండి, తాగునీటి ట్యాంకర్లను పంపండి మరియు ప్రధాన సంప్‌లో క్లోరిన్ కలపండి.`;
      if (lang === 'hi') return `${loc} के निवासियों को तत्काल पानी उबालकर पीने की सलाह जारी करें, पीने के लिए पानी के टैंकर भेजें और मुख्य आपूर्ति संप में क्लोरीन मिलाएं।`;
      return match[0];
    }
  },
  {
    pattern: /deploy an electrical-mechanical pump technician team to test the starter panel/i,
    te: 'స్టార్టర్ ప్యానెల్‌ను పరీక్షించడానికి ఎలక్ట్రికల్-మెకానికల్ టెక్నీషియన్ బృందాన్ని పంపండి మరియు గృహావసరాలకు తాత్కాలికంగా ట్యాంకర్ల ద్వారా నీటిని సరఫరా చేయండి.',
    hi: 'स्टार्टर पैनल की जांच के लिए तकनीशियन टीम तैनात करें और दैनिक घरेलू उपयोग के लिए अस्थायी रूप से टैंकरों द्वारा जलापूर्ति सुनिश्चित करें।'
  },
  {
    pattern: /measure dynamic pressure using pressure gauges at distribution nodes/i,
    te: 'పంపిణీ కేంద్రాల వద్ద ప్రెజర్ గేజ్‌ల ద్వారా నీటి పీడనాన్ని కొలవండి మరియు ఆ ప్రాంతానికి తగినంత నీరు వెళ్లేలా మధ్యంతర బ్యాలెన్సింగ్ వాల్వ్‌లను సర్దుబాటు చేయండి.',
    hi: 'नोड्स पर प्रेशर गेज से पानी के दबाव को मापें और प्रभावित क्षेत्र की ओर पर्याप्त दबाव निर्देशित करने के लिए वाल्व को समायोजित करें।'
  },
  {
    pattern: /mobilize municipal water tankers immediately.*minimum 40 lpcd.*in (.*?)[,.]/i,
    fn: (match, lang) => {
      const loc = getLocalizedLocation(match[1], lang);
      if (lang === 'te') return `${loc} లోని ప్రభావిత కుటుంబాలకు తక్షణమే స్వచ్ఛమైన తాగునీటిని (కనీసం 40 LPCD) అందించడానికి ట్యాంకర్లను తరలించండి మరియు ప్రధాన సరఫరా వాల్వ్‌లను పరిశీలించండి.`;
      if (lang === 'hi') return `${loc} के प्रभावित परिवारों को तुरंत सुरक्षित पेयजल (न्यूनतम 40 एलपीसीडी) उपलब्ध कराने के लिए पानी के टैंकर भेजें और आपूर्ति वाल्व की जांच करें।`;
      return match[0];
    }
  },
  {
    pattern: /mobilize municipal water tankers immediately/i,
    te: 'ప్రభావిత కుటుంబాలకు తక్షణమే స్వచ్ఛమైన తాగునీటిని అందించడానికి మున్సిపల్/పంచాయతీ నీటి ట్యాంకర్లను తరలించండి మరియు ప్రధాన సరఫరా వాల్వ్‌లను పరిశీలించండి.',
    hi: 'प्रभावित परिवारों को तत्काल सुरक्षित पेयजल उपलब्ध कराने के लिए तुरंत पानी के टैंकर भेजें और मुख्य आपूर्ति वाल्व की जांच करें।'
  },
  {
    pattern: /install fluorescent warning barricades around deep potholes/i,
    te: 'లోతైన గుంతల చుట్టూ రేడియం హెచ్చరిక బారికేడ్లను ఏర్పాటు చేయండి మరియు తక్షణ ప్రమాదాలను నివారించడానికి 24 గంటల్లో రాపిడ్-సెట్టింగ్ కోల్డ్-మిక్స్ తారు ప్యాచ్ వేయండి.',
    hi: 'गहरे गड्ढों के चारों ओर चेतावनी बैरिकेड लगाएं और तत्काल दुर्घटनाओं को रोकने के लिए 24 घंटे के भीतर कोल्ड-मिक्स डामर पैच लगाएं।'
  },
  {
    pattern: /deploy a portable diesel dewatering pump to remove standing water/i,
    te: 'రోడ్డుపై నిలిచిన నీటిని తొలగించడానికి పోర్టబుల్ డీజిల్ పంపును మోహరించండి మరియు పూడికతో మూసుకుపోయిన కల్వర్టు ఇన్‌లెట్లను వెంటనే శుభ్రం చేయండి.',
    hi: 'सड़क से जमा पानी निकालने के लिए डीजल पंप तैनात करें और पुलिया के बंद इनलेट्स को तुरंत साफ कराएं।'
  },
  {
    pattern: /erect rigid physical barriers, restrict passage of heavy vehicles/i,
    te: 'బలమైన భౌతిక అడ్డంకులను ఏర్పాటు చేయండి, భారీ వాహనాల రాకపోకలను నియంత్రించండి మరియు గ్రామీణ ట్రాఫిక్ కోసం ప్రత్యామ్నాయ దారిని సూచించండి.',
    hi: 'मजबूत बैरिकेड लगाएं, भारी वाहनों के प्रवेश पर रोक लगाएं और वैकल्पिक डायवर्जन मार्ग का बोर्ड लगाएं।'
  },
  {
    pattern: /grade critical damaged sections and lay temporary gravel\/quarry dust/i,
    te: 'తీవ్రంగా దెబ్బతిన్న రోడ్డు భాగాలను చదును చేసి, స్థానిక ప్రయాణికుల రాకపోకలకు జారకుండా తాత్కాలిక గ్రావెల్/క్వారీ డస్ట్ వేయండి.',
    hi: 'गंभीर रूप से क्षतिग्रस्त सड़क को समतल करें और सुरक्षित आवागमन के लिए अस्थायी रूप से गिट्टी व खदान की धूल डालें।'
  },
  {
    pattern: /immediately open the 11kv gang operated \(go\) air-break switch/i,
    te: 'ట్రాన్స్‌ఫార్మర్‌ను వేరు చేయడానికి వెంటనే 11kV GO ఎయిర్-బ్రేక్ స్విచ్‌ను ఆఫ్ చేయండి, భద్రతా సరిహద్దును ఏర్పాటు చేయండి మరియు మొబైల్ క్రేన్ వాహనాన్ని మోహరించండి.',
    hi: 'ट्रांसफार्मर को अलग करने के लिए तुरंत 11kV गैंग ऑपरेटेड (GO) स्विच खोलें, सुरक्षा घेरा बनाएं और मोबाइल क्रेन वाहन भेजें।'
  },
  {
    pattern: /trip the local feeder at the sub-station immediately.*cordon off/i,
    te: 'సబ్‌స్టేషన్‌లో స్థానిక ఫీడర్‌ను తక్షణమే ట్రిప్ చేయండి, ప్రమాదకరమైన వైర్ జోన్‌ను హెచ్చరిక టేపుతో మూసివేయండి మరియు లైన్‌మెన్ ఎమర్జెన్సీ స్క్వాడ్‌ను పంపండి.',
    hi: 'सबस्टेशन पर स्थानीय फीडर को तुरंत बंद करें, लटके तारों वाले क्षेत्र को चेतावनी टेप से घेरें और लाइनमैन आपातकालीन टीम तैनात करें।'
  },
  {
    pattern: /inspect sub-station on-load tap changer \(oltc\) positions/i,
    te: 'సబ్‌స్టేషన్ OLTC స్థానాలను తనిఖీ చేయండి, మీటర్ల వద్ద ఫేజ్ లోడ్‌ను బ్యాలెన్స్ చేయండి మరియు చివరి ఇళ్ల వద్ద డిజిటల్ వోల్టేజ్ రీడింగులను నమోదు చేయండి.',
    hi: 'सबस्टेशन टैप चेंजर (OLTC) की जांच करें, मीटरों के बीच लोड संतुलित करें और अंतिम छोर पर वोल्टेज रीडिंग दर्ज करें।'
  },
  {
    pattern: /inspect the substation relay trip log, dispatch a line patrol team/i,
    te: 'సబ్‌స్టేషన్ రిలే ట్రిప్ లాగ్‌ను పరిశీలించండి, లోపాలను గుర్తించడానికి లైన్ పెట్రోలింగ్ బృందాన్ని పంపండి మరియు విద్యుత్ సరఫరాను వేగంగా పునరుద్ధరించండి.',
    hi: 'सबस्टेशन रिले ट्रिप लॉग की जांच करें, फॉल्ट ढूंढने के लिए लाइन गश्ती दल रवाना करें और शीघ्र बिजली बहाल करें।'
  },
  {
    pattern: /deploy a sanitation worker team with rodding gear.*temephos/i,
    te: 'రాడింగ్ పరికరాలతో పారిశుధ్య కార్మికుల బృందాన్ని మోహరించి అడ్డంకులను తొలగించండి, మురుగు మార్గాల వెంట టెమిఫాస్ దోమల లార్వా మందు మరియు బ్లీచింగ్ చల్లండి.',
    hi: 'नाली सफाई के औजारों के साथ सफाई दल भेजकर अवरोध हटाएं और किनारों पर लार्वा-रोधी रसायन व चूना छिड़कें।'
  },
  {
    pattern: /deploy a municipal tipper truck and sanitation crew to clear the accumulated garbage dump/i,
    te: 'పేరుకుపోయిన చెత్తను వెంటనే ఎత్తడానికి మున్సిపల్ టిప్పర్ ట్రక్కు, సిబ్బందిని పంపండి మరియు ఆ స్థలాన్ని సున్నం, బ్లీచింగ్ పౌడర్‌తో శుభ్రం చేయండి.',
    hi: 'कचरे के ढेर को तुरंत साफ करने के लिए टिपर ट्रक और सफाई दस्ता तैनात करें तथा चूना व ब्लीचिंग पाउडर से कीटाणुरहित करें।'
  },
  {
    pattern: /notify dm&ho to immediately depute an on-call medical officer.*104 mobile medical/i,
    te: 'వెంటనే ఆన్-కాల్ మెడికల్ ఆఫీసర్‌ను నియమించాలని లేదా 104 మొబైల్ మెడికల్ యూనిట్‌ను పంపాలని DM&HO కు తక్షణ సమాచారం అందించండి.',
    hi: 'तत्काल ऑन-कॉल चिकित्सा अधिकारी तैनात करने या 104 मोबाइल मेडिकल वैन भेजने के लिए DM&HO को सूचित करें।'
  },
  {
    pattern: /dispatch an emergency drug requisition kit from the district central medical warehouse/i,
    te: 'జిల్లా కేంద్ర వైద్య గిడ్డంగి నుండి అత్యవసర ఔషధ కిట్‌ను 24 గంటల్లోగా స్థానిక ఆరోగ్య కేంద్రానికి చేర్చండి.',
    hi: 'जिला केंद्रीय दवा गोदाम से 24 घंटे के भीतर स्वास्थ्य केंद्र को आपातकालीन दवा किट भेजें।'
  },
  {
    pattern: /immediately cordon off the unsafe classroom, shift students/i,
    te: 'ప్రమాదకరమైన తరగతి గదిని వెంటనే మూసివేయండి, విద్యార్థులను సురక్షితమైన ప్రత్యామ్నాయ గది లేదా కమ్యూనిటీ హాల్‌కు తరలించండి మరియు పంచాయతీ రాజ్ ఎగ్జిక్యూటివ్ ఇంజనీర్ ద్వారా అత్యవసర భద్రతా తనిఖీని ఆదేశించండి.',
    hi: 'असुरक्षित कक्षा को तुरंत खाली कर सील करें, छात्रों को सुरक्षित वैकल्पिक कमरे या सामुदायिक भवन में स्थानांतरित करें और आपातकालीन सुरक्षा निरीक्षण का आदेश दें।'
  },
  {
    pattern: /dispatch a plumbing technician team to restore water flow immediately.*drinking water jars/i,
    te: 'నీటి ప్రవాహాన్ని పునరుద్ధరించడానికి వెంటనే ప్లంబింగ్ టెక్నీషియన్‌ను పంపండి మరియు విద్యార్థుల కోసం తాత్కాలికంగా ప్యాకేజ్డ్ తాగునీటి జార్లను అందించండి.',
    hi: 'पानी की आपूर्ति तुरंत बहाल करने के लिए प्लंबर टीम भेजें और छात्रों के लिए पीने के पानी के जार उपलब्ध कराएं।'
  },
  {
    pattern: /direct the local village administrative officer \(vro\) and panchayat secretary/i,
    te: 'స్థానిక గ్రామ రెవెన్యూ అధికారి (VRO) మరియు పంచాయతీ కార్యదర్శి 24 గంటల్లో స్థలాన్ని పరిశీలించి ప్రాథమిక నివేదిక సమర్పించేలా ఆదేశించండి.',
    hi: 'स्थानीय ग्राम राजस्व अधिकारी (VRO) और पंचायत सचिव को 24 घंटे में निरीक्षण कर प्रारंभिक स्थिति रिपोर्ट देने का निर्देश दें।'
  }
];

export const AI_CAUSE_TRANSLATIONS = {
  'High pressure surge (water hammer) during distribution changeover': {
    te: 'పంపిణీ మార్పిడి సమయంలో అధిక పీడన ఉప్పెన (వాటర్ హామర్)',
    hi: 'वितरण परिवर्तन के दौरान उच्च दबाव वृद्धि (वॉटर हैमर)',
  },
  'Physical trauma from road excavation or heavy vehicle wheel load': {
    te: 'రహదారి తవ్వకాలు లేదా భారీ వాహనాల బరువు వల్ల కలిగే భౌతిక ఒత్తిడి',
    hi: 'सड़क खुदाई या भारी वाहनों के भार से होने वाला भौतिक नुकसान',
  },
  'Aging PVC/AC joint degradation and soil subsidence': {
    te: 'పాత PVC/AC పైపు కీళ్ల క్షీణత మరియు భూమి కుంగిపోవడం',
    hi: 'पुराने पीवीसी/एसी जोड़ों का क्षरण और मिट्टी का धंसना',
  },
  'Sub-surface wastewater ingress into clean water pipes during low-pressure intervals': {
    te: 'తక్కువ పీడనం ఉన్న సమయంలో శుభ్రమైన నీటి పైపుల్లోకి భూగర్భ మురుగునీరు చేరడం',
    hi: 'कम दबाव के दौरान साफ पानी के पाइपों में भूमिगत गंदे पानी का रिसाव',
  },
  'Overhead reservoir (OHSR) sedimentation and biological biofilm buildup': {
    te: 'ఓవర్‌హెడ్ రిజర్వాయర్ (OHSR) లో అవక్షేపాలు మరియు బయోఫిల్మ్ పేరుకుపోవడం',
    hi: 'ओवरहेड जलाशय (OHSR) में तलछट और जैविक बायोफिल्म का जमाव',
  },
  'Agricultural fertilizer or septic tank seepage near shallow pipeline routes': {
    te: 'పైప్‌లైన్ మార్గాల సమీపంలో వ్యవసాయ ఎరువులు లేదా సెప్టిక్ ట్యాంక్ మురుగు ఊరడం',
    hi: 'उथली पाइपलाइन मार्गों के पास कृषि उर्वरक या सेप्टिक टैंक का रिसाव',
  },
  'Electrical voltage fluctuation causing motor winding burnout': {
    te: 'విద్యుత్ వోల్టేజ్ హెచ్చుతగ్గుల వల్ల మోటార్ వైండింగ్ కాలిపోవడం',
    hi: 'विद्युत वोल्टेज के उतार-चढ़ाव से मोटर वाइंडिंग का जलना',
  },
  'Dry run damage from seasonal groundwater table depletion': {
    te: 'భూగర్భ జలాలు తగ్గడం వల్ల మోటార్ డ్రై రన్ జరిగి దెబ్బతినడం',
    hi: 'मौसमी भूजल स्तर गिरने से मोटर का ड्राई रन में खराब होना',
  },
  'Impeller blockage by sand or silt particles': {
    te: 'ఇసుక లేదా సిల్ట్ కణాల వల్ల ఇంపెల్లర్ జామ్ అవ్వడం',
    hi: 'रेत या गाद के कणों से प्ररित करनेवाला (इम्पेलर) अवरुद्ध होना',
  },
  'Hydraulic head drop due to excessive distance from the overhead reservoir': {
    te: 'ఓవర్‌హెడ్ రిజర్వాయర్ నుండి దూరం ఎక్కువగా ఉండటం వల్ల పీడనం తగ్గడం',
    hi: 'ओवरहेड जलाशय से अत्यधिक दूरी के कारण हाइड्रोलिक दबाव में कमी',
  },
  'Unauthorized direct suction pumps installed by upstream consumers': {
    te: 'పై ప్రాంతాల వినియోగదారులు అనధికారికంగా నేరుగా మోటార్లు బిగించి నీటిని లాగడం',
    hi: 'ऊपरी उपभोक्ताओं द्वारा अवैध रूप से लगाए गए डायरेक्ट सक्शन पंप',
  },
  'Mineral scaling and sediment choke inside the distribution pipe': {
    te: 'పంపిణీ పైపు లోపల ఖనిజ లవణాలు మరియు అవక్షేపాలు పేరుకుపోవడం',
    hi: 'वितरण पाइप के अंदर खनिज लवण और तलछट का जमना',
  },
  'Bulk transmission feeder disruption or canal supply shutdown': {
    te: 'ప్రధాన ఫీడర్ సరఫరాలో అంతరాయం లేదా కాలువ నీటి సరఫరా నిలిచిపోవడం',
    hi: 'थोक फीडर लाइन में रुकावट या नहर आपूर्ति का बंद होना',
  },
  'Pump house operational breakdown or power supply trip': {
    te: 'పంప్ హౌస్ పనితీరులో లోపం లేదా విద్యుత్ సరఫరా ట్రిప్ అవ్వడం',
    hi: 'पंप हाउस संचालन में खराबी या बिजली आपूर्ति का ट्रिप होना',
  },
  'Distribution valve scheduling mismanagement at Gram Panchayat level': {
    te: 'గ్రామ పంచాయతీ స్థాయిలో పంపిణీ వాల్వ్ షెడ్యూలింగ్ లోపాల నిర్వహణ',
    hi: 'ग्राम पंचायत स्तर पर वितरण वाल्व समय सारिणी का कुप्रबंधन',
  },
  'Bituminous binder stripping caused by monsoon water infiltration': {
    te: 'వర్షపు నీరు చేరడం వల్ల తారు బైండర్ ఊడిపోవడం',
    hi: 'मानसून के पानी के रिसाव से डामर बाइंडर का अलग होना',
  },
  'Heavy axle-load vehicular traffic exceeding pavement design capacity': {
    te: 'రహదారి సామర్థ్యానికి మించిన భారీ వాహనాల రాకపోకలు',
    hi: 'सड़क की डिजाइन क्षमता से अधिक भारी वाहनों का आवागमन',
  },
  'Sub-grade settlement and lack of underlying drainage support': {
    te: 'భూమి కుంగిపోవడం మరియు అడుగున డ్రైనేజీ సదుపాయం లేకపోవడం',
    hi: 'सब-ग्रेड का धंसना और नीचे जल निकासी व्यवस्था का अभाव',
  },
  'Absence of roadside drains to divert precipitation runoff': {
    te: 'వర్షపు నీటిని మళ్లించడానికి రోడ్డు పక్కన డ్రైనేజీ కాలువలు లేకపోవడం',
    hi: 'बारिश के पानी की निकासी के लिए सड़क किनारे नालियों का न होना',
  },
  'Camber erosion causing water to pool at the center of the road': {
    te: 'రోడ్డు వాలు క్షీణించడం వల్ల రహదారి మధ్యలో నీరు నిలిచిపోవడం',
    hi: 'सड़क के ढलान (कैम्बर) के क्षरण से सड़क के बीच पानी जमा होना',
  },
  'Blocked downstream culvert outlet causing backwater flooding': {
    te: 'కల్వర్టు అవుట్‌లెట్ పూడికతో మూసుకుపోవడం వల్ల నీరు వెనక్కి తన్నడం',
    hi: 'पुलिया का आउटलेट बंद होने से पानी का बैकफ्लो होना',
  },
  'High-velocity flood scouring undermining culvert footing': {
    te: 'భారీ వరద ప్రవాహం వల్ల కల్వర్టు పునాది కోతకు గురికావడం',
    hi: 'तेज बाढ़ के बहाव से पुलिया की नींव का कटना',
  },
  'Overloaded transit vehicles causing structural fatigue cracking': {
    te: 'పరిమితికి మించిన లోడుతో తిరిగే వాహనాల వల్ల నిర్మాణంలో పగుళ్లు',
    hi: 'ओवरलोड वाहनों के कारण संरचनात्मक दरारें आना',
  },
  'Inadequate waterway opening causing hydraulic pressure buildup': {
    te: 'నీటి ప్రవాహానికి సరిపడా దారి లేకపోవడం వల్ల నీటి ఒత్తిడి పెరగడం',
    hi: 'पर्याप्त जल निकासी मार्ग न होने से जल दबाव का बढ़ना',
  },
  'Natural weathering and expiration of pavement design lifecycle': {
    te: 'సహజసిద్ధ వాతావరణ ప్రభావం మరియు రహదారి కాలపరిమితి ముగియడం',
    hi: 'प्राकृतिक क्षरण और सड़क के डिजाइन जीवनकाल का समाप्त होना',
  },
  'Heavy agricultural tractor and machinery movement': {
    te: 'భారీ వ్యవసాయ ట్రాక్టర్లు మరియు యంత్రాల అధిక రాకపోకలు',
    hi: 'भारी कृषि ट्रैक्टरों और मशीनरी की अत्यधिक आवाजाही',
  },
  'Soil erosion along road berms and shoulders': {
    te: 'రహదారి అంచులు మరియు భుజాల వెంట మట్టి కోతకు గురికావడం',
    hi: 'सड़क के किनारों पर मिट्टी का कटाव',
  },
  'Excessive simultaneous load exceeding rated transformer kVA capacity': {
    te: 'ట్రాన్స్‌ఫార్మర్ kVA సామర్థ్యానికి మించి ఏకకాలంలో అధిక లోడ్ పడటం',
    hi: 'ट्रांसफार्मर की kVA क्षमता से अधिक एक साथ अत्यधिक लोड पड़ना',
  },
  'Low dielectric strength of transformer cooling oil': {
    te: 'ట్రాన్స్‌ఫార్మర్ కూలింగ్ ఆయిల్ యొక్క విద్యుద్విరోధక సామర్థ్యం తగ్గడం',
    hi: 'ट्रांसफार्मर कूलिंग ऑयल की परावैद्युत (डाइइलेक्ट्रिक) शक्ति कम होना',
  },
  'Lightning surge or phase-to-earth fault on secondary lines': {
    te: 'పిడుగుపాటు ఉప్పెన లేదా సెకండరీ లైన్లలో ఫేజ్-టు-ఎర్త్ ఫాల్ట్',
    hi: 'आकाशीय बिजली का झटका या द्वितीयक लाइनों पर फेज-टू-अर्थ फॉल्ट',
  },
  'Storm wind damage or tree branch impact snapping stay wires': {
    te: 'తుఫాను గాలులు లేదా చెట్ల కొమ్మలు పడి సపోర్టింగ్ వైర్లు తెగిపోవడం',
    hi: 'आंधी-तूफान या पेड़ों की शाखाएं गिरने से सपोर्टिंग तारों का टूटना',
  },
  'Soil erosion weakening the utility pole foundation': {
    te: 'మట్టి కోత వల్ల విద్యుత్ స్తంభం పునాది బలహీనపడటం',
    hi: 'मिट्टी के कटाव से बिजली के खंभे की नींव कमजोर होना',
  },
  'Thermal elongation and mechanical fatigue of aluminum conductors (ACSR)': {
    te: 'అల్యూమినియం కండక్టర్ల వేడి వ్యాకోచం మరియు యాంత్రిక అలసట',
    hi: 'एल्यूमीनियम कंडक्टरों का तापीय विस्तार और यांत्रिक तनाव',
  },
  'Excessive length of low-tension feeder exceeding permissible limits': {
    te: 'అనుమతించబడిన పరిమితి కంటే తక్కువ-టెన్షన్ (LT) ఫీడర్ పొడవు ఎక్కువగా ఉండటం',
    hi: 'लो-टेंशन (LT) फीडर की लंबाई अनुमेय सीमा से अधिक होना',
  },
  'Unbalanced single-phase loading on the distribution transformer': {
    te: 'పంపిణీ ట్రాన్స్‌ఫార్మర్‌పై సింగిల్-ఫేజ్ లోడ్ అసమతుల్యత',
    hi: 'वितरण ट्रांसफार्मर पर सिंगल-फेज लोड का असंतुलन',
  },
  'Heavy unauthorized agricultural pump load without power factor correction': {
    te: 'పవర్ ఫ్యాక్టర్ లేకుండా అనధికారిక వ్యవసాయ పంపుల అధిక లోడ్',
    hi: 'पावर फैक्टर सुधार के बिना भारी अनधिकृत कृषि पंप लोड',
  },
  'Vegetation and tree branch touch causing transient ground faults': {
    te: 'చెట్ల కొమ్మలు లైన్లకు తగలడం వల్ల తాత్కాలిక ఎర్త్ ఫాల్ట్‌లు ఏర్పడటం',
    hi: 'पेड़ों की शाखाएं तारों को छूने से क्षणिक अर्थ फॉल्ट होना',
  },
  'Punctured pin/disc insulators leaking charge during morning dew': {
    te: 'దెబ్బతిన్న పిన్/డిస్క్ ఇన్సులేటర్ల నుండి తేమ వేళల్లో కరెంట్ లీక్ అవ్వడం',
    hi: 'क्षतिग्रस्त पिन/डिस्क इंसुलेटर से ओस के दौरान करंट का रिसाव',
  },
  'Overloaded feeder circuit breaker tripping on thermal protection': {
    te: 'ఓవర్‌లోడ్ వల్ల థర్మల్ ప్రొటెక్షన్‌తో ఫీడర్ సర్క్యూట్ బ్రేకర్ ట్రిప్ అవ్వడం',
    hi: 'ओवरलोड के कारण थर्मल प्रोटेक्शन पर फीडर सर्किट ब्रेकर का ट्रिप होना',
  },
  'Plastic waste and construction debris dumped into open drains': {
    te: 'బహిరంగ కాలువల్లో ప్లాస్టిక్ వ్యర్థాలు మరియు నిర్మాణ వ్యర్థాలు వేయడం',
    hi: 'खुली नालियों में प्लास्टिक कचरा और निर्माण मलबा फेंकना',
  },
  'Silt accumulation due to deficient drainage bed slope': {
    te: 'కాలువ అడుగున తగినంత వాలు లేకపోవడం వల్ల పూడిక పేరుకుపోవడం',
    hi: 'नाली में ढलान की कमी के कारण गाद और कीचड़ का जमा होना',
  },
  'Collapse of internal masonry walls of underground drain segments': {
    te: 'భూగర్భ డ్రైనేజీ భాగాల అంతర్గత గోడలు కూలిపోవడం',
    hi: 'भूमिगत नाली की आंतरिक दीवारों का ढह जाना',
  },
  'Breakdown or irregular scheduling of village sanitation collection vehicle': {
    te: 'గ్రామ పారిశుధ్య చెత్త సేకరణ వాహనం మొరాయించడం లేదా అనియమిత షెడ్యూల్',
    hi: 'ग्रामीण स्वच्छता कचरा वाहन की खराबी या अनियमित समय सारिणी',
  },
  'Absence of designated waste collection bins in the neighborhood': {
    te: 'ప్రాంతంలో నిర్దేశిత చెత్త సేకరణ డబ్బాలు లేకపోవడం',
    hi: 'क्षेत्र में निर्धारित कचरा डिब्बों का न होना',
  },
  'Lack of public awareness on segregated disposal practices': {
    te: 'చెత్తను వేరుచేసి పారవేయడంపై ప్రజలలో అవగాహన కొరత',
    hi: 'कचरा अलग-अलग करके निपटाने के बारे में जागरूकता की कमी',
  },
  'Staff vacancy or uncoordinated medical leave without replacement deputation': {
    te: 'సిబ్బంది ఖాళీలు లేదా ప్రత్యామ్నాయం లేకుండా సెలవులపై వెళ్లడం',
    hi: 'स्टाफ के रिक्त पद या बिना प्रतिनियुक्ति के समन्वयहीन छुट्टियां',
  },
  'Lack of strict duty time enforcement at sub-center level': {
    te: 'ఉప-కేంద్ర స్థాయిలో విధి నిర్వహణ వేళల కచ్చితమైన అమలు లేకపోవడం',
    hi: 'उप-केंद्र स्तर पर ड्यूटी के समय का कड़ाई से पालन न होना',
  },
  'Transportation hurdles for medical personnel assigned to remote facilities': {
    te: 'మారుమూల ప్రాంతాల్లో పనిచేసే వైద్య సిబ్బందికి రవాణా ఇబ్బందులు',
    hi: 'दूरदराज के केंद्रों में तैनात चिकित्सा कर्मियों के लिए परिवहन कठिनाइयां',
  },
  'Delayed indent submission through the APMSIDC supply chain portal': {
    te: 'APMSIDC పోర్టల్ ద్వారా మందుల ఇండెంట్ సమర్పణలో జాప్యం',
    hi: 'APMSIDC पोर्टल के माध्यम से दवाओं की मांग भेजने में देरी',
  },
  'Unexpected surge in seasonal infections depleting buffer inventory': {
    te: 'సీజనల్ వ్యాధులు అకస్మాత్తుగా పెరగడం వల్ల నిల్వలు త్వరగా ఖాళీ అవ్వడం',
    hi: 'मौसमी बीमारियों में अचानक वृद्धि से बफर स्टॉक का समाप्त होना',
  },
  'Logistical delays in pharmaceutical transport from district store': {
    te: 'జిల్లా మందుల గిడ్డంగి నుండి సరఫరా రవాణాలో లాజిస్టిక్స్ జాప్యం',
    hi: 'जिला दवा गोदाम से परिवहन में लॉजिस्टिक संबंधी देरी',
  },
  'Weathering of aging roof slab without waterproofing renewal': {
    te: 'వాటర్‌ప్రూఫింగ్ లేకుండా పాత పైకప్పు స్లాబ్ వాతావరణ ప్రభావానికి గురికావడం',
    hi: 'वाटरप्रूफिंग के बिना पुरानी छत की स्लैब का मौसम की मार से खराब होना',
  },
  'Blocked rooftop rainwater drainage spouts causing pooling': {
    te: 'పైకప్పు వర్షపు నీటి పైపులు మూసుకుపోయి నీరు నిలిచిపోవడం',
    hi: 'छत के बरसाती पानी की नालियां बंद होने से पानी का जमाव',
  },
  'Foundation movement or settlement due to moisture ingress': {
    te: 'తేమ చేరడం వల్ల పునాది కదలడం లేదా కుంగిపోవడం',
    hi: 'नमी के रिसाव के कारण नींव का हिलना या धंसना',
  },
  'Plumbing pipe fractures or broken sanitary ware': {
    te: 'ప్లంబింగ్ పైపులు పగలడం లేదా శానిటరీ వస్తువులు దెబ్బతినడం',
    hi: 'प्लंबिंग पाइप टूटना या सेनेटरी वेयर का क्षतिग्रस्त होना',
  },
  'Submersible pump or electrical connection failure at school borewell': {
    te: 'పాఠశాల బోర్‌వెల్ వద్ద సబ్‌మెర్సిబుల్ పంప్ లేదా విద్యుత్ వైఫల్యం',
    hi: 'स्कूल के बोरवेल में सबमर्सिबल पंप या बिजली कनेक्शन की विफलता',
  },
  'Lack of institutional cleaning and maintenance protocol': {
    te: 'సంస్థాగత పరిశుభ్రత మరియు క్రమబద్ధ నిర్వహణ పద్ధతి లేకపోవడం',
    hi: 'संस्थागत सफाई और रखरखाव प्रोटोकॉल का अभाव',
  },
  'Infrastructure degradation requiring scheduled administrative maintenance': {
    te: 'షెడ్యూల్డ్ పరిపాలనా నిర్వహణ అవసరమయ్యే మౌలిక సదుపాయాల క్షీణత',
    hi: 'बुनियादी ढांचे का क्षरण जिसके लिए प्रशासनिक रखरखाव की आवश्यकता है',
  },
  'Unresolved civic coordination between departmental stakeholders': {
    te: 'వివిధ శాఖల భాగస్వాముల మధ్య పరిష్కారం కాని పౌర సమన్వయం',
    hi: 'विभागीय हितधारकों के बीच अनसुलझा नागरिक समन्वय',
  },
  'Encroachment or physical impediment affecting public convenience': {
    te: 'ప్రజా సౌకర్యానికి ఆటంకం కలిగించే ఆక్రమణ లేదా భౌతిక అడ్డంకులు',
    hi: 'सार्वजनिक सुविधा को प्रभावित करने वाला अतिक्रमण या भौतिक बाधा',
  },
};

export const AI_STEP_TRANSLATIONS = {
  'Close nearest zonal isolation valve to arrest water wastage': {
    te: 'నీటి వృథాను అరికట్టడానికి సమీప జోనల్ ఐసోలేషన్ వాల్వ్‌ను మూసివేయండి',
    hi: 'पानी की बर्बादी रोकने के लिए निकटतम जोनल आइसोलेशन वाल्व बंद करें',
  },
  'Excavate and dewater the damaged trench section': {
    te: 'దెబ్బతిన్న కందకం ప్రాంతాన్ని తవ్వి నీటిని తోడివేయండి',
    hi: 'क्षतिग्रस्त ट्रेंच सेक्शन की खुदाई करें और पानी बाहर निकालें',
  },
  'Splice and secure new pressure-grade pipe segment with mechanical joints': {
    te: 'కొత్త ప్రెజర్-గ్రేడ్ పైపును మెకానికల్ జాయింట్లతో బిగించండి',
    hi: 'नए प्रेशर-ग्रेड पाइप सेक्शन को मैकेनिकल जोड़ों से जोड़कर सुरक्षित करें',
  },
  'Conduct hydrostatic pressure test and line disinfection': {
    te: 'హైడ్రోస్టాటిక్ ప్రెజర్ టెస్ట్ మరియు లైన్ క్లోరినేషన్/శుద్ధి నిర్వహించండి',
    hi: 'हाइड्रोस्टैटिक दबाव परीक्षण और लाइन कीटाणुशोधन करें',
  },
  'Backfill trench, restore road surface, and resume scheduled supply': {
    te: 'కందకాన్ని పూడ్చి, రోడ్డు ఉపరితలాన్ని పునరుద్ధరించి సరఫరాను ప్రారంభించండి',
    hi: 'ट्रेंच को भरें, सड़क की सतह को ठीक करें और जलापूर्ति बहाल करें',
  },
  'Issue public alert to boil water and dispatch drinking water tankers': {
    te: 'నీటిని కాచి చల్లార్చి తాగాలని ప్రజలను అప్రమత్తం చేయండి, ట్యాంకర్లను పంపండి',
    hi: 'पानी उबालकर पीने का सार्वजनिक अलर्ट जारी करें और पानी के टैंकर भेजें',
  },
  'Draw multi-point water samples for rapid bacteriological culture testing': {
    te: 'త్వరిత బ్యాక్టీరియా పరీక్ష కోసం పలు ప్రదేశాలలో నీటి నమూనాలను సేకరించండి',
    hi: 'बैक्टीरियोलॉजिकल कल्चर जांच के लिए कई स्थानों से पानी के नमूने लें',
  },
  'Drain, scrub, and shock-chlorinate the overhead service reservoir': {
    te: 'ఓవర్‌హెడ్ సర్వీస్ రిజర్వాయర్‌ను ఖాళీ చేసి, రుద్ది, షాక్-క్లోరినేషన్ చేయండి',
    hi: 'ओवरहेड जलाशय को खाली करें, साफ करें और शॉक-क्लोरीनीकरण करें',
  },
  'Acoustically locate and seal wastewater ingress points along the line': {
    te: 'పైప్‌లైన్ వెంట మురుగునీరు చేరే ప్రదేశాలను గుర్తించి సీల్ చేయండి',
    hi: 'पाइपलाइन में गंदा पानी घुसने वाले स्थानों का पता लगाकर उन्हें सील करें',
  },
  'Flush distribution mains and verify safe chlorine residual (0.2-0.5 ppm) at consumer taps': {
    te: 'పంపిణీ లైన్లను ఫ్లష్ చేసి, కుళాయిల వద్ద క్లోరిన్ స్థాయి (0.2-0.5 ppm) ధృవీకరించండి',
    hi: 'वितरण लाइनों को फ्लश करें और नलों पर क्लोरीन स्तर (0.2-0.5 ppm) सत्यापित करें',
  },
  'Inspect electrical control panel, circuit breaker, and capacitor bank': {
    te: 'ఎలక్ట్రికల్ కంట్రోల్ ప్యానెల్, సర్క్యూట్ బ్రేకర్ మరియు కెపాసిటర్ బ్యాంక్‌ను తనిఖీ చేయండి',
    hi: 'इलेक्ट्रिकल कंट्रोल पैनल, सर्किट ब्रेकर और कैपेसिटर बैंक की जांच करें',
  },
  'Perform motor winding continuity and insulation test': {
    te: 'మోటార్ వైండింగ్ కంటిన్యుయిటీ మరియు ఇన్సులేషన్ పరీక్ష నిర్వహించండి',
    hi: 'मोटर वाइंडिंग निरंतरता और इन्सुलेशन परीक्षण करें',
  },
  'Hoist pump assembly if down-hole mechanical failure is detected': {
    te: 'బోర్‌వెల్ లోపల మెకానికల్ లోపం ఉంటే పంప్ అసెంబ్లీని పైకి తీయండి',
    hi: 'बोरवेल में यांत्रिक विफलता होने पर पंप असेंबली को बाहर निकालें',
  },
  'Replace or rewind motor and clean sand filter screen': {
    te: 'మోటారును మార్చండి లేదా రీవైండింగ్ చేయండి మరియు ఇసుక ఫిల్టర్ స్క్రీన్‌ను శుభ్రం చేయండి',
    hi: 'मोटर को बदलें या रिवाइंड करें और रेत फिल्टर स्क्रीन को साफ करें',
  },
  'Re-install pump, test discharge rate, and restore community access': {
    te: 'పంప్‌ను తిరిగి బిగించి, నీటి అవుట్‌పుట్ పరీక్షించి సరఫరాను పునరుద్ధరించండి',
    hi: 'पंप पुनः स्थापित करें, पानी के बहाव का परीक्षण करें और आपूर्ति बहाल करें',
  },
  'Conduct pressure profiling at key nodal junctions': {
    te: 'ముఖ్యమైన జంక్షన్ల వద్ద నీటి పీడన ప్రొఫైలింగ్ నిర్వహించండి',
    hi: 'प्रमुख नोडल जंक्शनों पर पानी के दबाव की जांच करें',
  },
  'Inspect and re-calibrate distribution valve opening schedules': {
    te: 'పంపిణీ వాల్వ్ తెరిచే సమయాలను తనిఖీ చేసి రీ-క్యాలిబ్రేట్ చేయండి',
    hi: 'वितरण वाल्व खोलने के कार्यक्रम की जांच और पुनर्गणना करें',
  },
  'Remove illegal inline suction motors along the feeder': {
    te: 'ఫీడర్ లైన్ వెంట అక్రమంగా అమర్చిన ఇన్-లైన్ సక్షన్ మోటార్లను తొలగించండి',
    hi: 'फीडर लाइन पर अवैध रूप से लगाए गए इन-लाइन सक्शन मोटरों को हटाएं',
  },
  'Desilt and swab choked distribution segments': {
    te: 'జామ్ అయిన పంపిణీ పైపుల్లోని పూడికను తొలగించి శుభ్రం చేయండి',
    hi: 'अवरुद्ध पाइपलाइन खंडों से गाद निकालें और सफाई करें',
  },
  'Verify minimum terminal pressure of 7 meters head at consumer taps': {
    te: 'వినియోగదారుల కుళాయిల వద్ద కనీసం 7 మీటర్ల హెడ్ పీడనం ఉండేలా చూసుకోండి',
    hi: 'उपभोक्ता नलों पर न्यूनतम 7 मीटर हेड का दबाव सुनिश्चित करें',
  },
  'Dispatch emergency potable water tankers to all affected streets': {
    te: 'ప్రభావిత వీధులన్నింటికీ అత్యవసర రక్షిత తాగునీటి ట్యాంకర్లను పంపండి',
    hi: 'सभी प्रभावित गलियों में आपातकालीन पेयजल टैंकर भेजें',
  },
  'Trace transmission line from main pump house to local reservoir': {
    te: 'ప్రధాన పంప్ హౌస్ నుండి స్థానిక రిజర్వాయర్ వరకు సరఫరా లైన్‌ను పరిశీలించండి',
    hi: 'मुख्य पंप हाउस से स्थानीय जलाशय तक ट्रांसमिशन लाइन की जांच करें',
  },
  'Rectify pumping equipment or feeder valve operational blocks': {
    te: 'పంపింగ్ పరికరాలు లేదా ఫీడర్ వాల్వ్ అడ్డంకులను సరిచేయండి',
    hi: 'पंपिंग उपकरण या फीडर वाल्व की परिचालन बाधाओं को ठीक करें',
  },
  'Refill overhead reservoir and verify distribution schedule': {
    te: 'ఓవర్‌హెడ్ ట్యాంక్‌ను తిరిగి నింపి, పంపిణీ షెడ్యూల్‌ను ధృవీకరించండి',
    hi: 'ओवरहेड जलाशय को दोबारा भरें और वितरण कार्यक्रम सत्यापित करें',
  },
  'Notify village secretariat and confirm tap flow in all wards': {
    te: 'గ్రామ సచివాలయానికి సమాచారం అందించి అన్ని వార్డుల్లో కుళాయి సరఫరాను నిర్ధారించండి',
    hi: 'ग्राम सचिवालय को सूचित करें और सभी वार्डों में नल आपूर्ति की पुष्टि करें',
  },
  'Erect hazard warning cones and speed-calming measures': {
    te: 'ప్రమాద హెచ్చరిక కోన్లు మరియు వేగ నియంత్రణ బోర్డులను ఏర్పాటు చేయండి',
    hi: 'खतरे की चेतावनी वाले शंकु (कोन) लगाएं और गति नियंत्रण के उपाय करें',
  },
  'Survey and measure pothole dimensions across affected stretch': {
    te: 'ప్రభావిత రహదారి పొడవునా గుంతల కొలతలను సర్వే చేయండి',
    hi: 'प्रभावित सड़क पर गड्ढों के आकार और गहराई का सर्वेक्षण करें',
  },
  'Saw-cut damaged edges to vertical faces and clean out loose aggregate': {
    te: 'దెబ్బతిన్న అంచులను నిలువుగా కత్తిరించి వదులుగా ఉన్న కంకరను శుభ్రం చేయండి',
    hi: 'क्षतिग्रस्त किनारों को सीधा काटें और ढीली गिट्टी को साफ करें',
  },
  'Apply cationic bitumen emulsion and compact bituminous mix': {
    te: 'క్యాటియోనిక్ బిటుమెన్ ఎమల్షన్ వేసి, బిటుమినస్ మిశ్రమాన్ని రోలర్‌తో గట్టిగా నొక్కండి',
    hi: 'बिटुमेन इमल्शन लगाएं और बिटुमिनस मिश्रण को रोलर से दबाकर समतल करें',
  },
  'Perform level check to ensure smooth riding quality and reopen lane': {
    te: 'రహదారి లెవెల్ సరిచూసి, ప్రయాణానికి అనుకూలంగా ఉన్నట్లు నిర్ధారించి తెరిచి ఉంచండి',
    hi: 'सड़क के स्तर की जांच करें और सुरक्षित यातायात के लिए मार्ग पुनः खोलें',
  },
  'Pump out ponded water using mobile dewatering pumps': {
    te: 'మొబైల్ డివాటరింగ్ పంపులను ఉపయోగించి నిలిచిన నీటిని తోడివేయండి',
    hi: 'मोबाइल पंपों का उपयोग करके जमा हुए पानी को बाहर निकालें',
  },
  'Clear silt and vegetative blocks from roadside drainage ditches': {
    te: 'రోడ్డు పక్కన కాలువల నుండి పూడిక మరియు చెత్తను తొలగించండి',
    hi: 'सड़क किनारे की नालियों से गाद और वनस्पति की रुकावटों को साफ करें',
  },
  'Regrade road shoulder to facilitate natural runoff': {
    te: 'నీరు సహజంగా బయటకు పోయేలా రోడ్డు అంచులను సరిచేయండి',
    hi: 'सड़क के किनारों को ढलान दें ताकि पानी स्वाभाविक रूप से बह सके',
  },
  'Construct pucca side drains with silt catchment pits': {
    te: 'సిల్ట్ పిట్లతో కూడిన పక్కా సైడ్ డ్రైనేజీ కాలువలను నిర్మించండి',
    hi: 'गाद रोकने वाले गड्ढों के साथ पक्की साइड नालियों का निर्माण करें',
  },
  'Apply overlay seal coat to protect asphalt binder from moisture': {
    te: 'తేమ నుండి తారును రక్షించడానికి సీల్ కోట్ లేయర్‌ను వేయండి',
    hi: 'नमी से डामर को बचाने के लिए सील कोट की परत लगाएं',
  },
  'Barricade vulnerable structure and signpost traffic detour': {
    te: 'బలహీనమైన నిర్మాణాన్ని బారికేడ్లతో మూసివేసి ట్రాఫిక్ మళ్లింపు బోర్డులను పెట్టండి',
    hi: 'कमजोर संरचना पर बैरिकेड लगाएं और ट्रैफिक डायवर्जन बोर्ड लगाएं',
  },
  'Conduct non-destructive testing and foundation scour assessment': {
    te: 'నాన్-డిస్ట్రక్టివ్ టెస్టింగ్ మరియు పునాది కోత అంచనాను నిర్వహించండి',
    hi: 'नॉन-डिस्ट्रक्टिव टेस्टिंग और नींव के कटाव का आकलन करें',
  },
  'Underpin foundation with boulder pitching and cement grouting': {
    te: 'బౌల్డర్ పిచింగ్ మరియు సిమెంట్ గ్రౌటింగ్‌తో పునాదిని బలోపేతం చేయండి',
    hi: 'बोल्डर पिचिंग और सीमेंट ग्राउटिंग से नींव को सुदृढ़ करें',
  },
  'Reconstruct damaged wing walls and concrete deck slab': {
    te: 'దెబ్బతిన్న వింగ్ వాల్స్ మరియు కాంక్రీట్ డెక్ స్లాబ్‌ను పునర్నిర్మించండి',
    hi: 'क्षतिग्रस्त विंग दीवारों और कंक्रीट डेक स्लैब का पुनर्निर्माण करें',
  },
  'Test structural load rating before restoring regular traffic': {
    te: 'సాధారణ ట్రాఫిక్‌ను పునరుద్ధరించే ముందు నిర్మాణ లోడ్ సామర్థ్యాన్ని పరీక్షించండి',
    hi: 'नियमित यातायात शुरू करने से पहले संरचनात्मक भार क्षमता की जांच करें',
  },
  'Conduct visual pavement condition index (PCI) survey': {
    te: 'రోడ్డు పరిస్థితి సూచిక (PCI) సర్వేను నిర్వహించండి',
    hi: 'सड़क की स्थिति सूचकांक (PCI) का विजुअल सर्वेक्षण करें',
  },
  'Fill localized depressions with stone metal and quarry dust': {
    te: 'గుంతలు మరియు లోతైన ప్రదేశాలను కంకర మరియు క్వారీ డస్ట్‌తో పూడ్చండి',
    hi: 'गड्ढों और ढलानों को पत्थर की गिट्टी और खदान की धूल से भरें',
  },
  'Clear encroaching roadside brush to improve sightlines': {
    te: 'చూపు సరిగ్గా కనిపించేలా రోడ్డు పక్కన పెరిగిన పొదలను తొలగించండి',
    hi: 'दृश्यता में सुधार के लिए सड़क किनारे की झाड़ियों को साफ करें',
  },
  'Prepare detailed project estimate for resurfacing': {
    te: 'రోడ్డు పునర్నిర్మాణానికి వివరణాత్మక ప్రాజెక్ట్ అంచనాను సిద్ధం చేయండి',
    hi: 'सड़क की रीसर्फेसिंग के लिए विस्तृत परियोजना प्राक्कलन तैयार करें',
  },
  'Execute bituminous overlay and paint road safety markers': {
    te: 'బిటుమినస్ ఓవర్‌లే వేసి, రోడ్డు భద్రతా గుర్తులను పెయింట్ చేయండి',
    hi: 'डामर की परत बिछाएं और सड़क सुरक्षा चिह्नों को पेंट करें',
  },
  'De-energize 11kV feeder and verify zero residual charge': {
    te: '11kV ఫీడర్‌ను ఆపివేసి, ఎటువంటి కరెంట్ లేదని నిర్ధారించుకోండి',
    hi: '11kV फीडर की बिजली बंद करें और अवशिष्ट चार्ज शून्य होने की पुष्टि करें',
  },
  'Disconnect and unbolt damaged transformer unit': {
    te: 'దెబ్బతిన్న ట్రాన్స్‌ఫార్మర్ యూనిట్ కనెక్షన్లను తీసివేసి అన్‌బోల్ట్ చేయండి',
    hi: 'क्षतिग्रस्त ट्रांसफार्मर यूनिट के कनेक्शन हटाएं और अलग करें',
  },
  'Mount replacement transformer with rated kVA capacity': {
    te: 'తగిన kVA సామర్థ్యం ఉన్న కొత్త ట్రాన్స్‌ఫార్మర్‌ను అమర్చండి',
    hi: 'निर्धारित kVA क्षमता वाला नया ट्रांसफार्मर स्थापित करें',
  },
  'Perform oil dielectric test, Megger test, and neutral grounding check': {
    te: 'ఆయిల్ డైలెక్ట్రిక్ టెస్ట్, మెగ్గర్ టెస్ట్ మరియు న్యూట్రల్ గ్రౌండింగ్ తనిఖీ చేయండి',
    hi: 'तेल परीक्षण, मेगर परीक्षण और न्यूट्रल अर्थिंग की जांच करें',
  },
  'Re-energize feeder, check terminal voltages, and restore power supply': {
    te: 'ఫీడర్‌ను ఆన్ చేసి, టెర్మినల్ వోల్టేజ్‌లను సరిచూసి విద్యుత్‌ను పునరుద్ధరించండి',
    hi: 'फीडर को चालू करें, वोल्टेज की जांच करें और बिजली आपूर्ति बहाल करें',
  },
  'Issue emergency line clearance (LC) to de-energize the feeder': {
    te: 'ఫీడర్‌ను ఆపడానికి అత్యవసర లైన్ క్లియరెన్స్ (LC) జారీ చేయండి',
    hi: 'फीडर बंद करने के लिए आपातकालीन लाइन क्लीयरेंस (LC) जारी करें',
  },
  'Erect safety barricades around fallen/sagging conductor lines': {
    te: 'తెగిపడిన/వేలాడుతున్న వైర్ల చుట్టూ రక్షణ బారికేడ్లను ఏర్పాటు చేయండి',
    hi: 'टूटे या लटके तारों के चारों ओर सुरक्षा बैरिकेड लगाएं',
  },
  'Straighten or replace damaged poles and concrete the base': {
    te: 'వంగిన స్తంభాలను సరిచేయండి లేదా కొత్తవి వేసి పునాదిని కాంక్రీట్ చేయండి',
    hi: 'क्षतिग्रस्त खंभों को सीधा करें या बदलें और आधार को कंक्रीट से पक्का करें',
  },
  'Pull and re-tension conductors with proper sag charts': {
    te: 'నియమిత సాగ్ చార్ట్ ప్రకారం వైర్లను లాగి సరిగ్గా బిగించండి',
    hi: 'मानक चार्ट के अनुसार तारों को खींचकर उचित तनाव दें',
  },
  'Cancel LC, energize line, and verify ground clearance compliance': {
    te: 'LC రద్దు చేసి, లైన్‌ను ఆన్ చేసి, భూమి నుండి సరైన ఎత్తును నిర్ధారించండి',
    hi: 'LC रद्द करें, लाइन चालू करें और जमीन से सुरक्षित ऊंचाई की जांच करें',
  },
  'Record 24-hour voltage and current profiles at feeder tail end': {
    te: 'ఫీడర్ చివరి ప్రాంతంలో 24 గంటల వోల్టేజ్ మరియు కరెంట్ రికార్డు నమోదు చేయండి',
    hi: 'फीडर के अंतिम छोर पर 24 घंटे का वोल्टेज और करंट प्रोफाइल रिकॉर्ड करें',
  },
  'Redistribute single-phase consumer connections evenly across R-Y-B phases': {
    te: 'సింగిల్-ఫేజ్ కనెక్షన్లను R-Y-B మూడు ఫేజులకు సమానంగా పంపిణీ చేయండి',
    hi: 'सिंगल-फेज कनेक्शनों को R-Y-B तीनों फेजों पर समान रूप से वितरित करें',
  },
  'Adjust transformer tap settings to elevate secondary voltage': {
    te: 'సెకండరీ వోల్టేజ్ పెంచడానికి ట్రాన్స్‌ఫార్మర్ ట్యాప్ సెట్టింగులను సరిచేయండి',
    hi: 'द्वितीयक वोल्टेज बढ़ाने के लिए ट्रांसफार्मर के टैप सेटिंग्स को समायोजित करें',
  },
  'Prepare estimate for LT line bifurcation and AB cabling': {
    te: 'LT లైన్ విభజన మరియు ఏరియల్ బంచ్డ్ కేబులింగ్ కోసం అంచనా సిద్ధం చేయండి',
    hi: 'एलटी लाइन विभाजन और एबी केबल बिछाने के लिए प्राक्कलन तैयार करें',
  },
  'Verify terminal voltage reaches standard 230V (+/- 6%)': {
    te: 'కుళాయిల/ఇళ్ల వద్ద వోల్టేజ్ ప్రామాణిక 230V (+/- 6%) చేరుకుందని నిర్ధారించండి',
    hi: 'अंतिम छोर पर वोल्टेज मानक 230V (+/- 6%) पहुंचने की पुष्टि करें',
  },
  'Review digital fault recorder logs at the 33/11kV substation': {
    te: '33/11kV సబ్‌స్టేషన్‌లో డిజిటల్ ఫాల్ట్ రికార్డర్ లాగ్‌లను సమీక్షించండి',
    hi: '33/11kV सबस्टेशन पर डिजिटल फॉल्ट रिकॉर्डर लॉग की समीक्षा करें',
  },
  'Conduct foot patrol along 11kV corridor to prune interfering branches': {
    te: 'అడ్డుగా ఉన్న కొమ్మలను నరకడానికి 11kV లైన్ వెంట కాలినడకన పెట్రోలింగ్ చేయండి',
    hi: 'बाधा डालने वाली टहनियों को काटने के लिए 11kV कॉरिडोर पर पैदल गश्त करें',
  },
  'Inspect and replace defective disc/pin insulators': {
    te: 'లోపభూయిష్ట డిస్క్/పిన్ ఇన్సులేటర్లను తనిఖీ చేసి మార్చండి',
    hi: 'दोषपूर्ण डिस्क/पिन इंसुलेटरों की जांच करें और बदलें',
  },
  'Check lightning arrester integrity and earth resistance': {
    te: 'లైట్నింగ్ అరెస్టర్ పరిస్థితి మరియు ఎర్త్ రెసిస్టెన్స్‌ను పరీక్షించండి',
    hi: 'तड़ित चालक (लाइटनिंग अरेस्टर) और अर्थिंग प्रतिरोध की जांच करें',
  },
  'Restore feeder supply and monitor load stability': {
    te: 'ఫీడర్ విద్యుత్‌ను పునరుద్ధరించి లోడ్ స్థిరత్వాన్ని పర్యవేక్షించండి',
    hi: 'फीडर आपूर्ति बहाल करें और लोड स्थिरता की निगरानी करें',
  },
  'Mobilize sanitation squad to remove surface debris and obstructions': {
    te: 'ఉపరితల చెత్త మరియు అడ్డంకులను తొలగించడానికి పారిశుధ్య బృందాన్ని పంపండి',
    hi: 'सड़क पर फैले कचरे और अवरोधों को हटाने के लिए सफाई दस्ता भेजें',
  },
  'Use high-pressure jetting/rodding machine to clear underground silt': {
    te: 'భూగర్భ పూడికను తొలగించడానికి హై-ప్రెజర్ జెట్టింగ్/రాడింగ్ మెషిన్ ఉపయోగించండి',
    hi: 'भूमिगत गाद साफ करने के लिए हाई-प्रेशर जेटिंग/रोडिंग मशीन का उपयोग करें',
  },
  'Pump out overflow wastewater from residential pathways': {
    te: 'నివాస ప్రాంతాల నుండి పొంగిపొర్లిన మురుగునీటిని పంప్ చేసి తోడండి',
    hi: 'आवासीय मार्गों से बहते गंदे पानी को पंप लगाकर बाहर निकालें',
  },
  'Replace broken drain cover slabs with reinforced concrete covers': {
    te: 'విరిగిన డ్రైనేజీ స్లాబ్‌లను తొలగించి రీఇన్‌ఫోర్స్డ్ కాంక్రీట్ మూతలను వేయండి',
    hi: 'टूटे नाली के ढक्कनों को हटाकर मजबूत कंक्रीट स्लैब लगाएं',
  },
  'Apply bleaching powder and anti-larval chemical spray across the zone': {
    te: 'ప్రాంతం అంతటా బ్లీచింగ్ పౌడర్ మరియు యాంటీ లార్వా రసాయన స్ప్రే చల్లండి',
    hi: 'पूरे क्षेत्र में ब्लीचिंग पाउडर और लार्वा-रोधी रसायन का छिड़काव करें',
  },
  'Clear existing solid waste mound using loader and tipper vehicle': {
    te: 'లోడర్ మరియు టిప్పర్ వాహనాన్ని ఉపయోగించి పేరుకుపోయిన చెత్తను ఎత్తండి',
    hi: 'लोडर और टिपर वाहन की मदद से जमा कचरे के ढेर को हटाएं',
  },
  'Disinfect cleared ground with lime powder and insecticide spray': {
    te: 'చెత్త తొలగించిన స్థలాన్ని సున్నం పౌడర్ మరియు క్రిమిసంహారక స్ప్రేతో శుభ్రం చేయండి',
    hi: 'साफ की गई जगह पर चूना पाउडर और कीटनाशक का छिड़काव करें',
  },
  'Place labeled community bins for wet and dry waste segregation': {
    te: 'తడి మరియు పొడి చెత్త కోసం లేబుల్ చేయబడిన సామూహిక డబ్బాలను ఏర్పాటు చేయండి',
    hi: 'गीले और सूखे कचरे के लिए लेबल लगे सामुदायिक डस्टबिन रखें',
  },
  'Schedule daily e-rickshaw waste collection route in the street': {
    te: 'వీధిలో రోజువారీ ఇ-రిక్షా చెత్త సేకరణ మార్గాన్ని నిర్ణయించండి',
    hi: 'गली में प्रतिदिन ई-रिक्शा कचरा संग्रहण का समय निर्धारित करें',
  },
  'Conduct community awareness meeting on clean sanitation disposal': {
    te: 'పరిశుభ్రమైన పారిశుధ్య నిర్వహణపై ప్రజలకు అవగాహన సదస్సు నిర్వహించండి',
    hi: 'स्वच्छ स्वच्छता निपटान पर सामुदायिक जागरूकता बैठक आयोजित करें',
  },
  'Issue notice to facility superintendent to account for staff absence': {
    te: 'సిబ్బంది గైర్హాజరీపై వివరణ కోరుతూ సూపరింటెండెంట్‌కు నోటీసు జారీ చేయండి',
    hi: 'कर्मचारियों की अनुपस्थिति पर स्पष्टीकरण के लिए अधीक्षक को नोटिस जारी करें',
  },
  'Depute standby Medical Officer from Community Health Centre (CHC)': {
    te: 'కమ్యూనిటీ హెల్త్ సెంటర్ (CHC) నుండి తాత్కాలిక మెడికల్ ఆఫీసర్‌ను నియమించండి',
    hi: 'सामुदायिक स्वास्थ्य केंद्र (CHC) से स्टैंडबाय चिकित्सा अधिकारी तैनात करें',
  },
  'Activate 104 Mobile Medical consultation van in the village': {
    te: 'గ్రామంలో 104 మొబైల్ మెడికల్ కన్సల్టేషన్ వ్యాన్‌ను అందుబాటులోకి తేవండి',
    hi: 'गांव में 104 मोबाइल मेडिकल कंसल्टेशन वैन को सक्रिय करें',
  },
  'Verify functional availability of tele-consultation equipment': {
    te: 'టెలి-మెడిసిన్ కన్సల్టేషన్ పరికరాలు పనిచేస్తున్నాయో లేదో నిర్ధారించుకోండి',
    hi: 'टेली-परामर्श उपकरणों की कार्यप्रणाली की जांच और पुष्टि करें',
  },
  'Implement daily biometric attendance reporting to DM&HO office': {
    te: 'DM&HO కార్యాలయానికి రోజువారీ బయోమెట్రిక్ హాజరు నివేదికను అమలు చేయండి',
    hi: 'DM&HO कार्यालय को दैनिक बायोमेट्रिक उपस्थिति रिपोर्टिंग लागू करें',
  },
  'Reconcile physical drug inventory against APMSIDC portal balances': {
    te: 'APMSIDC పోర్టల్ నిల్వలతో భౌతిక ఔషధ నిల్వలను సరిచూడండి',
    hi: 'APMSIDC पोर्टल के स्टॉक से वास्तविक दवा इन्वेंट्री का मिलान करें',
  },
  'Generate priority emergency indent for out-of-stock medicines': {
    te: 'స్టాక్ లేని మందుల కోసం అత్యవసర ఇండెంట్‌ను రూపొందించండి',
    hi: 'स्टॉक समाप्त दवाओं के लिए प्राथमिकता आपातकालीन मांग पत्र जारी करें',
  },
  'Deliver buffer drug supply from district central warehouse': {
    te: 'జిల్లా కేంద్ర గిడ్డంగి నుండి బఫర్ ఔషధ నిల్వలను తరలించండి',
    hi: 'जिला केंद्रीय दवा गोदाम से बफर दवाओं की आपूर्ति तुरंत प्राप्त करें',
  },
  'Verify proper storage and refrigeration for temperature-sensitive vials': {
    te: 'ఉష్ణోగ్రత సున్నిత ఔషధాలకు సరైన నిల్వ మరియు శీతలీకరణను నిర్ధారించండి',
    hi: 'तापमान-संवेदनशील दवाओं के लिए उचित भंडारण और प्रशीतन की जांच करें',
  },
  'Display public notice board of free available medicines at the clinic': {
    te: 'క్లినిక్‌లో ఉచితంగా లభించే మందుల వివరాల బోర్డును ప్రదర్శించండి',
    hi: 'क्लीनिक में उपलब्ध मुफ्त दवाओं का सार्वजनिक सूचना बोर्ड प्रदर्शित करें',
  },
  'Vacate and lock damaged classrooms to safeguard children': {
    te: 'పిల్లల భద్రత కోసం దెబ్బతిన్న తరగతి గదులను ఖాళీ చేసి తాళం వేయండి',
    hi: 'बच्चों की सुरक्षा के लिए क्षतिग्रस्त कक्षाओं को खाली कर ताला लगाएं',
  },
  'Conduct structural stability audit by Executive Engineer (PR)': {
    te: 'పంచాయతీ రాజ్ ఎగ్జిక్యూటివ్ ఇంజనీర్ ద్వారా నిర్మాణ స్థిరత్వ ఆడిట్ నిర్వహించండి',
    hi: 'कार्यकारी अभियंता (PR) द्वारा संरचनात्मक स्थिरता का ऑडिट कराएं',
  },
  'Clear rooftop water pooling and seal cracks with polymer mortar': {
    te: 'పైకప్పుపై నిలిచిన నీటిని తొలగించి పాలిమర్ మోర్టార్‌తో పగుళ్లను మూసివేయండి',
    hi: 'छत पर जमा पानी हटाएं और पॉलीमर मोर्टार से दरारों को भरें',
  },
  'Apply multi-layer elastomeric waterproof membrane': {
    te: 'బహుళ-పొర ఎలాస్టోమెరిక్ వాటర్‌ప్రూఫ్ పొరను వేయండి',
    hi: 'मल्टी-लेयर इलास्टोमेरिक वाटरप्रूफ कोटिंग लगाएं',
  },
  'Inspect repaired classrooms and issue structural fitness certificate': {
    te: 'బాగుచేసిన తరగతి గదులను పరిశీలించి నిర్మాణ ఫిట్‌నెస్ సర్టిఫికెట్ జారీ చేయండి',
    hi: 'मरम्मत की गई कक्षाओं का निरीक्षण करें और फिटनेस प्रमाणपत्र जारी करें',
  },
  'Inspect school water tank, pipeline, and toilet fixtures': {
    te: 'పాఠశాల నీటి ట్యాంక్, పైప్‌లైన్ మరియు టాయిలెట్ ఫిట్టింగులను తనిఖీ చేయండి',
    hi: 'स्कूल के पानी के टैंक, पाइपलाइन और शौचालय फिक्स्चर की जांच करें',
  },
  'Repair broken valves, faucets, and supply lines': {
    te: 'విరిగిన వాల్వ్‌లు, కుళాయిలు మరియు సరఫరా పైపులను బాగు చేయండి',
    hi: 'टूटे वाल्व, नल और जलापूर्ति लाइनों की मरम्मत करें',
  },
  'Install new overhead storage tank with automated float valve': {
    te: 'ఆటోమేటిక్ ఫ్లోట్ వాల్వ్‌తో కూడిన కొత్త ఓవర్‌హెడ్ వాటర్ ట్యాంక్‌ను అమర్చండి',
    hi: 'स्वचालित फ्लोट वाल्व के साथ नया ओवरहेड स्टोरेज टैंक स्थापित करें',
  },
  'Sanitize restrooms thoroughly with disinfectant solution': {
    te: 'క్రిమిసంహారక ద్రావణంతో వాష్‌రూమ్‌లను పూర్తిగా శానిటైజ్ చేయండి',
    hi: 'कीटाणुनाशक घोल से शौचालयों की पूरी तरह सफाई और स्वच्छता करें',
  },
  'Establish daily maintenance logbook managed by school headmaster': {
    te: 'ప్రధానోపాధ్యాయుడి పర్యవేక్షణలో రోజువారీ నిర్వహణ లాగ్‌బుక్‌ను ఏర్పాటు చేయండి',
    hi: 'स्कूल प्रधानाध्यापक द्वारा प्रबंधित दैनिक रखरखाव लॉगबुक स्थापित करें',
  },
  'Conduct on-ground site inspection with the complainant': {
    te: 'ఫిర్యాదుదారునితో కలిసి క్షేత్రస్థాయి స్థల తనిఖీని నిర్వహించండి',
    hi: 'शिकायतकर्ता के साथ मिलकर जमीनी निरीक्षण करें',
  },
  'Examine revenue maps and municipal records for jurisdiction': {
    te: 'పరిధి కోసం రెవెన్యూ మ్యాప్‌లు మరియు పురపాలక రికార్డులను పరిశీలించండి',
    hi: 'अधिकार क्षेत्र के लिए राजस्व मानचित्रों और नगरपालिका रिकॉर्ड की जांच करें',
  },
  'Issue departmental notice or work order for corrective action': {
    te: 'దిద్దుబాటు చర్యల కోసం శాఖాపరమైన నోటీసు లేదా పని ఉత్తర్వులను జారీ చేయండి',
    hi: 'सुधारात्मक कार्रवाई के लिए विभागीय नोटिस या कार्य आदेश जारी करें',
  },
  'Execute field remediation under supervisor oversight': {
    te: 'సూపర్‌వైజర్ పర్యవేక్షణలో క్షేత్రస్థాయి పరిష్కార పనులను చేపట్టండి',
    hi: 'पर्यवेक्षक की देखरेख में क्षेत्रीय समाधान कार्य निष्पादित करें',
  },
  'Document resolution with geo-tagged photographs and citizen sign-off': {
    te: 'జియో-ట్యాగ్ చేయబడిన ఫోటోలు మరియు పౌరుడి సంతకంతో పరిష్కారాన్ని నమోదు చేయండి',
    hi: 'जियो-टैग्ड फोटो और नागरिक के हस्ताक्षर के साथ समाधान का दस्तावेजीकरण करें',
  },
};

// =========================================================================
// Helper Functions
// =========================================================================

export const getLocalizedDistrict = (districtName, lang = 'en') => {
  if (!districtName || lang === 'en') return districtName || '';
  return DISTRICT_TRANSLATIONS[districtName]?.[lang] || districtName;
};

export const getLocalizedComplaintDesc = (desc, lang = 'en') => {
  if (!desc || lang === 'en') return desc || '';
  for (const item of COMPLAINT_DESCRIPTION_TRANSLATIONS) {
    if (item.pattern.test(desc)) {
      return item[lang] || desc;
    }
  }
  return desc;
};

export const getLocalizedProblem = (problem, lang = 'en') => {
  if (!problem || lang === 'en') return problem || '';
  for (const item of AI_PROBLEM_TRANSLATIONS) {
    const match = problem.match(item.pattern);
    if (match) {
      if (item.fn) return item.fn(match, lang);
      return item[lang] || problem;
    }
  }
  return problem;
};

export const getLocalizedAnalysis = (analysis, lang = 'en') => {
  if (!analysis || lang === 'en') return analysis || '';
  for (const item of AI_ANALYSIS_TRANSLATIONS) {
    const match = analysis.match(item.pattern);
    if (match) {
      if (item.fn) return item.fn(match, lang);
      return item[lang] || analysis;
    }
  }
  return analysis;
};

export const getLocalizedSolution = (sol, lang = 'en') => {
  if (!sol || lang === 'en') return sol || '';
  for (const item of AI_SOLUTION_TRANSLATIONS) {
    if (item.pattern.test(sol)) {
      return item[lang] || sol;
    }
  }
  return sol;
};

export const getLocalizedAction = (action, lang = 'en') => {
  if (!action || lang === 'en') return action || '';
  for (const item of AI_ACTION_TRANSLATIONS) {
    const match = action.match(item.pattern);
    if (match) {
      if (item.fn) return item.fn(match, lang);
      return item[lang] || action;
    }
  }
  return action;
};

export const getLocalizedLocation = (locStr, lang = 'en') => {
  if (!locStr || lang === 'en') return locStr || '';
  let res = String(locStr);
  // Replace districts
  for (const [enDist, trans] of Object.entries(DISTRICT_TRANSLATIONS)) {
    if (res.includes(enDist)) {
      res = res.replace(new RegExp(enDist, 'g'), trans[lang] || enDist);
    }
  }
  // Replace mandals and villages
  for (const [enName, trans] of Object.entries(MANDAL_VILLAGE_TRANSLATIONS)) {
    if (res.includes(enName)) {
      res = res.replace(new RegExp(enName, 'g'), trans[lang] || enName);
    }
  }
  return res;
};

export const getLocalizedOfficer = (officerStr, lang = 'en') => {
  if (!officerStr || lang === 'en') return officerStr || '';
  let res = String(officerStr);
  for (const [enDesig, trans] of Object.entries(OFFICER_DESIGNATION_MAP)) {
    if (res.includes(enDesig)) {
      res = res.replace(new RegExp(enDesig, 'g'), trans[lang] || enDesig);
    }
  }
  // Handle honorifics
  if (lang === 'te') {
    res = res.replace(/^Sri\.\s*/i, 'శ్రీ ').replace(/^Smt\.\s*/i, 'శ్రీమతి ').replace(/^Dr\.\s*/i, 'డా. ');
  } else if (lang === 'hi') {
    res = res.replace(/^Sri\.\s*/i, 'श्री ').replace(/^Smt\.\s*/i, 'श्रीमती ').replace(/^Dr\.\s*/i, 'डॉ. ');
  }
  return res;
};

export const getLocalizedTeam = (team, lang = 'en') => {
  if (!team || lang === 'en') return team;
  const mapped = TEAM_TRANSLATIONS[team.name];
  return {
    ...team,
    name: mapped?.name?.[lang] || team.name,
    department: mapped?.department?.[lang] || team.department,
    district: mapped?.district?.[lang] || getLocalizedDistrict(team.district, lang),
    area: mapped?.area?.[lang] || getLocalizedLocation(team.area, lang),
    officer: mapped?.officer?.[lang] || getLocalizedOfficer(team.officer, lang),
  };
};

export const getLocalizedCause = (cause, lang = 'en') => {
  if (!cause || lang === 'en') return cause || '';
  const trimmed = String(cause).trim();
  if (AI_CAUSE_TRANSLATIONS[trimmed]?.[lang]) {
    return AI_CAUSE_TRANSLATIONS[trimmed][lang];
  }
  const match = Object.entries(AI_CAUSE_TRANSLATIONS).find(([key]) =>
    key.toLowerCase() === trimmed.toLowerCase() ||
    trimmed.toLowerCase().includes(key.toLowerCase()) ||
    key.toLowerCase().includes(trimmed.toLowerCase())
  );
  if (match && match[1]?.[lang]) {
    return match[1][lang];
  }
  return cause;
};

export const getLocalizedCauses = (causes, lang = 'en') => {
  if (!Array.isArray(causes) || lang === 'en') return causes || [];
  return causes.map(c => getLocalizedCause(c, lang));
};

export const getLocalizedStep = (step, lang = 'en') => {
  if (!step || lang === 'en') return step || '';
  const trimmed = String(step).trim();
  if (AI_STEP_TRANSLATIONS[trimmed]?.[lang]) {
    return AI_STEP_TRANSLATIONS[trimmed][lang];
  }
  const match = Object.entries(AI_STEP_TRANSLATIONS).find(([key]) =>
    key.toLowerCase() === trimmed.toLowerCase() ||
    trimmed.toLowerCase().includes(key.toLowerCase()) ||
    key.toLowerCase().includes(trimmed.toLowerCase())
  );
  if (match && match[1]?.[lang]) {
    return match[1][lang];
  }
  return step;
};

export const getLocalizedSteps = (steps, lang = 'en') => {
  if (!Array.isArray(steps) || lang === 'en') return steps || [];
  return steps.map(s => getLocalizedStep(s, lang));
};

export const getLocalizedEstTime = (timeStr, lang = 'en') => {
  if (!timeStr || lang === 'en') return timeStr || '';
  let res = String(timeStr).trim();
  if (lang === 'te') {
    res = res
      .replace(/(\d+(?:-\d+)?)\s*(?:hours?|hrs?)/gi, '$1 గంటలు')
      .replace(/(\d+(?:-\d+)?)\s*(?:days?)/gi, '$1 రోజులు')
      .replace(/(\d+(?:-\d+)?)\s*(?:weeks?)/gi, '$1 వారాలు')
      .replace(/(\d+(?:-\d+)?)\s*(?:months?)/gi, '$1 నెలలు')
      .replace(/immediate|urgent/gi, 'తక్షణం');
  } else if (lang === 'hi') {
    res = res
      .replace(/(\d+(?:-\d+)?)\s*(?:hours?|hrs?)/gi, '$1 घंटे')
      .replace(/(\d+(?:-\d+)?)\s*(?:days?)/gi, '$1 दिन')
      .replace(/(\d+(?:-\d+)?)\s*(?:weeks?)/gi, '$1 सप्ताह')
      .replace(/(\d+(?:-\d+)?)\s*(?:months?)/gi, '$1 महीने')
      .replace(/immediate|urgent/gi, 'तत्काल');
  }
  return res;
};

export const getLocalizedDepartment = (dept, lang = 'en') => {
  if (!dept || lang === 'en') return dept || '';
  const trimmed = String(dept).trim();
  return DEPARTMENT_TRANSLATIONS[trimmed]?.[lang] || dept;
};

export default {
  DISTRICT_TRANSLATIONS,
  MANDAL_VILLAGE_TRANSLATIONS,
  OFFICER_DESIGNATION_MAP,
  DEPARTMENT_TRANSLATIONS,
  TEAM_TRANSLATIONS,
  COMPLAINT_DESCRIPTION_TRANSLATIONS,
  AI_PROBLEM_TRANSLATIONS,
  AI_ANALYSIS_TRANSLATIONS,
  AI_SOLUTION_TRANSLATIONS,
  AI_ACTION_TRANSLATIONS,
  AI_CAUSE_TRANSLATIONS,
  AI_STEP_TRANSLATIONS,
  getLocalizedDistrict,
  getLocalizedComplaintDesc,
  getLocalizedProblem,
  getLocalizedAnalysis,
  getLocalizedSolution,
  getLocalizedAction,
  getLocalizedLocation,
  getLocalizedOfficer,
  getLocalizedTeam,
  getLocalizedCause,
  getLocalizedCauses,
  getLocalizedStep,
  getLocalizedSteps,
  getLocalizedEstTime,
  getLocalizedDepartment,
};
