const Scheme = require('../models/Scheme');
const { SCHEME_TRANSLATIONS } = require('../data/schemeTranslationsData');

/**
 * Helper: extract the English string value from a potentially multilingual field.
 * Supports both plain strings and { en, te, hi } objects.
 */
const getEnString = (field) => {
  if (!field) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'object') return field.en || field.te || field.hi || '';
  return String(field);
};

// Canonical 12 categories required by GeoAI platform
const CANONICAL_CATEGORIES = [
  'Agriculture',
  'Education',
  'Health',
  'Housing',
  'Employment and Unemployment Assistance',
  'Social Welfare',
  'Women Empowerment',
  'Financial Assistance',
  'Rural Development',
  'Pension',
  'Skill Development',
  'Transport and Travel Assistance'
];

/**
 * Map aliases / legacy category values to canonical category names.
 */
const normalizeCategory = (cat) => {
  if (!cat) return 'Other';
  if (cat === 'Healthcare') return 'Health';
  if (cat === 'Employment') return 'Employment and Unemployment Assistance';
  return cat;
};

// GET /api/schemes
const getSchemes = async (req, res) => {
  try {
    const { category, search, schemeType } = req.query;

    // 1. Fetch all active schemes to calculate dynamic database counts
    const allActiveSchemes = await Scheme.find({ active: true }).sort({ createdAt: 1 });

    const total = allActiveSchemes.length;
    const centralCount = allActiveSchemes.filter((s) => s.schemeType === 'Central').length;
    const stateCount = allActiveSchemes.filter((s) => s.schemeType === 'State').length;

    // Build dynamic category counts from actual records
    const categoryCounts = {};
    CANONICAL_CATEGORIES.forEach((c) => {
      categoryCounts[c] = 0;
    });

    allActiveSchemes.forEach((s) => {
      const canonical = normalizeCategory(s.category);
      if (categoryCounts[canonical] !== undefined) {
        categoryCounts[canonical]++;
      } else {
        categoryCounts[canonical] = (categoryCounts[canonical] || 0) + 1;
      }
    });

    // 2. Apply filters
    let filtered = allActiveSchemes;

    // Filter by schemeType ('Central' | 'State')
    if (schemeType && schemeType !== 'All') {
      filtered = filtered.filter(
        (s) => (s.schemeType || 'State').toLowerCase() === schemeType.toLowerCase()
      );
    }

    // Filter by category
    if (category && category !== 'All') {
      const targetCat = normalizeCategory(category).toLowerCase();
      filtered = filtered.filter(
        (s) => normalizeCategory(s.category).toLowerCase() === targetCat
      );
    }

    // Search by name, description, benefits, category
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      filtered = filtered.filter((s) => {
        const name = getEnString(s.name).toLowerCase();
        const description = getEnString(s.description).toLowerCase();
        const benefits = getEnString(s.benefits).toLowerCase();
        const cat = (s.category || '').toLowerCase();
        return (
          name.includes(q) ||
          description.includes(q) ||
          benefits.includes(q) ||
          cat.includes(q)
        );
      });
    }

    res.json({
      success: true,
      count: filtered.length,
      summary: {
        total,
        centralCount,
        stateCount,
        categoryCounts,
      },
      schemes: filtered,
    });
  } catch (error) {
    console.error('Error fetching schemes:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch schemes.' });
  }
};

// GET /api/schemes/:id
const getSchemeById = async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (!scheme || !scheme.active) {
      return res.status(404).json({ success: false, message: 'Scheme not found or inactive.' });
    }
    res.json({ success: true, scheme });
  } catch (error) {
    console.error('Error fetching scheme by id:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch scheme details.' });
  }
};

// POST /api/schemes (government)
const createScheme = async (req, res) => {
  try {
    const scheme = await Scheme.create(req.body);
    res.status(201).json({ success: true, message: 'Scheme created.', scheme });
  } catch (error) {
    console.error('Create scheme error:', error);
    res.status(500).json({ success: false, message: 'Failed to create scheme.' });
  }
};

// PUT /api/schemes/:id (government)
const updateScheme = async (req, res) => {
  try {
    const scheme = await Scheme.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!scheme) return res.status(404).json({ success: false, message: 'Scheme not found.' });
    res.json({ success: true, message: 'Scheme updated.', scheme });
  } catch (error) {
    console.error('Update scheme error:', error);
    res.status(500).json({ success: false, message: 'Failed to update scheme.' });
  }
};

// DELETE /api/schemes/:id (government)
const deleteScheme = async (req, res) => {
  try {
    await Scheme.findByIdAndUpdate(req.params.id, { active: false });
    res.json({ success: true, message: 'Scheme deactivated.' });
  } catch (error) {
    console.error('Delete scheme error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete scheme.' });
  }
};

/**
 * Evaluates eligibility for a single scheme given user inputs.
 */
const evaluateSingleScheme = (scheme, profile, language = 'en') => {
  const rules = scheme.eligibilityRules || {};
  const passedChecks = [];
  const failedChecks = [];
  const missingInformation = [];

  const isTe = language === 'te';
  const isHi = language === 'hi';

  const numAge = profile.age !== undefined && profile.age !== '' ? parseInt(profile.age, 10) : null;
  const numIncome = profile.income !== undefined && profile.income !== '' ? parseFloat(profile.income) : null;
  const cleanGender = profile.gender ? profile.gender.toLowerCase() : '';
  const cleanOccupation = profile.occupation ? profile.occupation.trim().toLowerCase() : '';
  const cleanCategory = profile.beneficiaryCategory ? profile.beneficiaryCategory.trim().toLowerCase() : '';
  const studentStatus = profile.studentStatus || '';
  const employmentStatus = profile.employmentStatus || '';
  const district = profile.district ? profile.district.trim() : '';
  const state = profile.state ? profile.state.trim().toLowerCase() : '';

  // 1. State check for State schemes
  if (scheme.schemeType === 'State' && (scheme.state || 'Andhra Pradesh').toLowerCase() === 'andhra pradesh') {
    if (state && state !== 'andhra pradesh' && state !== 'ap') {
      failedChecks.push(
        isTe ? 'ఈ పథకం కేవలం ఆంధ్రప్రదేశ్ శాశ్వత నివాసితులకు మాత్రమే వర్తిస్తుంది.' :
        isHi ? 'यह योजना केवल आंध्र प्रदेश के स्थायी निवासियों के लिए है।' :
        'This scheme is exclusively for permanent residents of Andhra Pradesh.'
      );
    } else if (state === 'andhra pradesh' || state === 'ap') {
      passedChecks.push(
        isTe ? 'ఆంధ్రప్రదేశ్ శాశ్వత నివాసి.' :
        isHi ? 'आंध्र प्रदेश के स्थायी निवासी।' :
        'Resident of Andhra Pradesh.'
      );
    }
  }

  // 2. Age check
  if (rules.minAge !== undefined && rules.minAge !== null) {
    if (numAge === null) {
      missingInformation.push(
        isTe ? `వయస్సు వివరాలు అవసరం (కనీసం ${rules.minAge} సంవత్సరాలు).` :
        isHi ? `आयु आवश्यक है (न्यूनतम ${rules.minAge} वर्ष)।` :
        `Age is required (minimum ${rules.minAge} years).`
      );
    } else if (numAge >= rules.minAge) {
      passedChecks.push(
        isTe ? `వయస్సు (${numAge}) కనీస అర్హత ${rules.minAge} సంవత్సరాలకు సరిపోయింది.` :
        isHi ? `आयु (${numAge}) न्यूनतम आवश्यकता ${rules.minAge} वर्ष को पूरा करती है।` :
        `Age (${numAge}) meets minimum requirement of ${rules.minAge} years.`
      );
    } else {
      failedChecks.push(
        isTe ? `వయస్సు (${numAge}) కనీస వయస్సు ${rules.minAge} సంవత్సరాల కంటే తక్కువ.` :
        isHi ? `आयु (${numAge}) न्यूनतम आयु ${rules.minAge} वर्ष से कम है।` :
        `Age (${numAge}) is below the minimum age of ${rules.minAge} years.`
      );
    }
  }

  if (rules.maxAge !== undefined && rules.maxAge !== null) {
    if (numAge === null) {
      missingInformation.push(
        isTe ? `వయస్సు వివరాలు అవసరం (గరిష్టంగా ${rules.maxAge} సంవత్సరాలు).` :
        isHi ? `आयु आवश्यक है (अधिकतम ${rules.maxAge} वर्ष)।` :
        `Age is required (maximum ${rules.maxAge} years).`
      );
    } else if (numAge <= rules.maxAge) {
      passedChecks.push(
        isTe ? `వయస్సు (${numAge}) గరిష్ట పరిమితి ${rules.maxAge} సంవత్సరాల లోపు ఉంది.` :
        isHi ? `आयु (${numAge}) अधिकतम सीमा ${rules.maxAge} वर्ष के भीतर है।` :
        `Age (${numAge}) is within maximum limit of ${rules.maxAge} years.`
      );
    } else {
      failedChecks.push(
        isTe ? `వయస్సు (${numAge}) గరిష్ట వయస్సు పరిమితి ${rules.maxAge} సంవత్సరాలను మించిపోయింది.` :
        isHi ? `आयु (${numAge}) अधिकतम आयु सीमा ${rules.maxAge} वर्ष से अधिक है।` :
        `Age (${numAge}) exceeds the maximum age limit of ${rules.maxAge} years.`
      );
    }
  }

  // 3. Gender check
  if (rules.gender && rules.gender !== 'any') {
    const genderLabel = rules.gender === 'female' ? (isTe ? 'మహిళ' : isHi ? 'महिला' : 'Female') : (isTe ? 'పురుష' : isHi ? 'पुरुष' : 'Male');
    if (!cleanGender || cleanGender === 'any') {
      missingInformation.push(
        isTe ? `లింగ ధృవీకరణ అవసరం (పథకం ${genderLabel} అభ్యర్థులకు మాత్రమే).` :
        isHi ? `लिंग सत्यापन आवश्यक (${genderLabel} आवेदकों के लिए)।` :
        `Gender verification required (scheme is for ${rules.gender}).`
      );
    } else if (cleanGender === rules.gender.toLowerCase()) {
      passedChecks.push(
        isTe ? `లింగ అర్హత సరిపోలింది (${genderLabel}).` :
        isHi ? `लिंग पात्रता मेल खाती है (${genderLabel})।` :
        `Gender requirement matched (${rules.gender}).`
      );
    } else {
      failedChecks.push(
        isTe ? `ఈ పథకం కేవలం ${genderLabel} దరఖాస్తుదారులకు మాత్రమే కేటాయించబడింది.` :
        isHi ? `यह योजना केवल ${genderLabel} आवेदकों के लिए आरक्षित है।` :
        `This scheme is reserved for ${rules.gender} applicants only.`
      );
    }
  }

  // 4. Occupation & Beneficiary Category check
  const allowedOccupations = (rules.occupation || []).map((o) => o.toLowerCase());
  const allowedBeneficiaries = (rules.beneficiaryCategory || []).map((b) => b.toLowerCase());
  const hasOccupationRule = allowedOccupations.length > 0 && !allowedOccupations.includes('any') && !allowedOccupations.includes('all');
  const hasBeneficiaryRule = allowedBeneficiaries.length > 0 && !allowedBeneficiaries.includes('any') && !allowedBeneficiaries.includes('all');

  if (hasOccupationRule || hasBeneficiaryRule) {
    const userRoleIdentities = [cleanOccupation, cleanCategory].filter(Boolean);

    if (userRoleIdentities.length === 0) {
      missingInformation.push(
        isTe ? 'వృత్తి లేదా లబ్ధిదారు వర్గం వివరాలు (ఉదా. రైతు, కళాకారుడు, విద్యార్థి) అవసరం.' :
        isHi ? 'व्यवसाय या लाभार्थी श्रेणी (जैसे किसान, कारीगर, छात्र) आवश्यक है।' :
        'Occupation or beneficiary category (e.g. Farmer, Artisan, Student) is required.'
      );
    } else {
      const matchesOccupation = hasOccupationRule
        ? allowedOccupations.some((o) => userRoleIdentities.some((u) => u.includes(o) || o.includes(u)))
        : false;

      const matchesBeneficiary = hasBeneficiaryRule
        ? allowedBeneficiaries.some((b) => userRoleIdentities.some((u) => u.includes(b) || b.includes(u)))
        : false;

      if (matchesOccupation || matchesBeneficiary) {
        passedChecks.push(
          isTe ? `లక్షిత లబ్ధిదారు / వృత్తి ప్రొఫైల్ సరిపోలింది (${cleanOccupation || cleanCategory}).` :
          isHi ? `लक्षित लाभार्थी / व्यवसाय प्रोफाइल मेल खाती है (${cleanOccupation || cleanCategory})।` :
          `Target beneficiary / occupation profile matched (${cleanOccupation || cleanCategory}).`
        );
      } else {
        const requiredNames = [...allowedOccupations, ...allowedBeneficiaries].join(', ');
        failedChecks.push(
          isTe ? `ఈ పథకం నిర్దిష్ట లబ్ధిదారుల సమూహాలకు మాత్రమే వర్తిస్తుంది (${requiredNames}).` :
          isHi ? `यह योजना विशिष्ट लाभार्थी समूहों के लिए है (${requiredNames})।` :
          `Scheme targets specific beneficiary groups (${requiredNames}).`
        );
      }
    }
  }

  // 5. Income check
  if (rules.incomeLimit !== undefined && rules.incomeLimit !== null) {
    if (numIncome === null) {
      missingInformation.push(
        isTe ? `వార్షిక కుటుంబ ఆదాయం వివరాలు అవసరం (గరిష్ట పరిమితి ₹${rules.incomeLimit.toLocaleString('en-IN')}).` :
        isHi ? `वार्षिक पारिवारिक आय विवरण आवश्यक है (सीमा ₹${rules.incomeLimit.toLocaleString('en-IN')})।` :
        `Annual family income is required (must be within ₹${rules.incomeLimit.toLocaleString('en-IN')}).`
      );
    } else if (numIncome <= rules.incomeLimit) {
      passedChecks.push(
        isTe ? `వార్షిక కుటుంబ ఆదాయం (₹${numIncome.toLocaleString('en-IN')}) నిర్దేశిత ₹${rules.incomeLimit.toLocaleString('en-IN')} పరిమితి లోపు ఉంది.` :
        isHi ? `वार्षिक पारिवारिक आय (₹${numIncome.toLocaleString('en-IN')}) निर्धारित ₹${rules.incomeLimit.toLocaleString('en-IN')} सीमा के भीतर है।` :
        `Annual family income (₹${numIncome.toLocaleString('en-IN')}) is within the ₹${rules.incomeLimit.toLocaleString('en-IN')} ceiling.`
      );
    } else {
      failedChecks.push(
        isTe ? `వార్షిక కుటుంబ ఆదాయం (₹${numIncome.toLocaleString('en-IN')}) అనుమతించదగిన ₹${rules.incomeLimit.toLocaleString('en-IN')} పరిమితిని మించిపోయింది.` :
        isHi ? `वार्षिक पारिवारिक आय (₹${numIncome.toLocaleString('en-IN')}) स्वीकार्य सीमा ₹${rules.incomeLimit.toLocaleString('en-IN')} से अधिक है।` :
        `Annual family income (₹${numIncome.toLocaleString('en-IN')}) exceeds the allowable limit of ₹${rules.incomeLimit.toLocaleString('en-IN')}.`
      );
    }
  }

  // 6. Student status check
  if (rules.studentStatus && rules.studentStatus !== 'any') {
    if (!studentStatus || studentStatus === 'any') {
      missingInformation.push(
        isTe ? `విద్యార్థి స్థితి వివరాలు అవసరం (${rules.studentStatus}).` :
        isHi ? `छात्र स्थिति विवरण आवश्यक है (${rules.studentStatus})।` :
        `Student status required (scheme is for ${rules.studentStatus}s).`
      );
    } else if (studentStatus.toLowerCase() === rules.studentStatus.toLowerCase()) {
      passedChecks.push(
        isTe ? `విద్యార్థి స్థితి సరిపోలింది (${rules.studentStatus}).` :
        isHi ? `छात्र स्थिति मेल खाती है (${rules.studentStatus})।` :
        `Student status matched (${rules.studentStatus}).`
      );
    } else {
      failedChecks.push(
        isTe ? `ఈ పథకానికి దరఖాస్తుదారు ${rules.studentStatus} అయి ఉండాలి.` :
        isHi ? `आवेदक को इस योजना हेतु ${rules.studentStatus} होना चाहिए।` :
        `Applicant must be a ${rules.studentStatus} for this scheme.`
      );
    }
  }

  // 7. Employment status check
  if (rules.employmentStatus && rules.employmentStatus !== 'any') {
    if (!employmentStatus || employmentStatus === 'any') {
      missingInformation.push(
        isTe ? `ఉపాధి స్థితి వివరాలు అవసరం (${rules.employmentStatus}).` :
        isHi ? `रोजगार स्थिति विवरण आवश्यक है (${rules.employmentStatus})।` :
        `Employment status required (${rules.employmentStatus}).`
      );
    } else if (employmentStatus.toLowerCase() === rules.employmentStatus.toLowerCase()) {
      passedChecks.push(
        isTe ? `ఉపాధి స్థితి సరిపోలింది (${rules.employmentStatus}).` :
        isHi ? `रोजगार स्थिति मेल खाती है (${rules.employmentStatus})।` :
        `Employment status matched (${rules.employmentStatus}).`
      );
    } else {
      failedChecks.push(
        isTe ? `ఈ పథకానికి దరఖాస్తుదారు ${rules.employmentStatus} అయి ఉండాలి.` :
        isHi ? `आवेदक को इस योजना हेतु ${rules.employmentStatus} होना चाहिए।` :
        `Applicant must be ${rules.employmentStatus} for this scheme.`
      );
    }
  }

  // 8. District check
  if (rules.districts && rules.districts.length > 0) {
    if (!district) {
      missingInformation.push(
        isTe ? 'జిల్లా ధృవీకరణ వివరాలు అవసరం.' :
        isHi ? 'जिला सत्यापन आवश्यक है।' :
        'District verification required.'
      );
    } else {
      const match = rules.districts.some((d) => d.toLowerCase() === district.toLowerCase());
      if (match) {
        passedChecks.push(
          isTe ? `జిల్లా (${district}) పథక పరిధిలో ఉంది.` :
          isHi ? `जिला (${district}) लक्षित कवरेज क्षेत्र के भीतर है।` :
          `District (${district}) is within target coverage area.`
        );
      } else {
        failedChecks.push(
          isTe ? `ఈ పథకం నిర్దిష్ట జిల్లాలకు మాత్రమే పరిమితం చేయబడింది (${rules.districts.join(', ')}).` :
          isHi ? `योजना विशिष्ट जिलों तक सीमित है (${rules.districts.join(', ')})।` :
          `Scheme is restricted to specific districts (${rules.districts.join(', ')}).`
        );
      }
    }
  }

  // Determine overall status
  let status = isTe ? 'మరింత సమాచారం అవసరం' : isHi ? 'अधिक जानकारी की आवश्यकता है' : 'More Information Required';
  if (failedChecks.length > 0) {
    status = isTe ? 'అర్హత ఉండే అవకాశం తక్కువ' : isHi ? 'पात्र न होने की संभावना है' : 'Likely Not Eligible';
  } else if (passedChecks.length > 0 && missingInformation.length === 0) {
    status = isTe ? 'అర్హత ఉండే అవకాశం ఉంది' : isHi ? 'पात्र होने की संभावना है' : 'Likely Eligible';
  } else if (passedChecks.length > 0 && missingInformation.length > 0) {
    status = isTe ? 'మరింత సమాచారం అవసరం' : isHi ? 'अधिक जानकारी की आवश्यकता है' : 'More Information Required';
  }

  const rawName = getEnString(scheme.name);
  const localizedName = SCHEME_TRANSLATIONS[rawName]?.[language]?.name || rawName;

  const disclaimer = isTe
    ? 'ఈ ఆటోమేటెడ్ చెక్ కేవలం సలహా మాత్రమే మరియు అధికారిక మంజూరును హామీ ఇవ్వదు. తుది ఆమోదం సంబంధిత ప్రభుత్వ శాఖ ద్వారా పత్రాల పరిశీలనకు లోబడి ఉంటుంది.'
    : isHi
    ? 'यह स्वचालित जांच केवल सलाहकारी है और आधिकारिक स्वीकृति की गारंटी नहीं देती। अंतिम स्वीकृति सक्षम विभाग द्वारा भौतिक दस्तावेजों की जांच के अधीन है।'
    : 'This automated check is advisory and does not guarantee official sanction. Final approval is subject to document scrutiny by the competent government department.';

  return {
    schemeId: scheme._id,
    schemeName: localizedName,
    rawName,
    status,
    passedChecks,
    failedChecks,
    missingInformation,
    disclaimer,
  };
};

// POST /api/schemes/check-eligibility
const checkEligibility = async (req, res) => {
  try {
    const { schemeId, language = 'en', ...profile } = req.body;

    // A. Single scheme assessment
    if (schemeId) {
      const scheme = await Scheme.findById(schemeId);
      if (!scheme || !scheme.active) {
        return res.status(404).json({ success: false, message: 'Scheme not found.' });
      }

      const evaluation = evaluateSingleScheme(scheme, profile, language);
      return res.json({
        success: true,
        singleScheme: true,
        evaluation,
      });
    }

    // B. Multi-scheme assessment across all active schemes
    const schemes = await Scheme.find({ active: true }).sort({ createdAt: 1 });
    const eligible = [];
    const possiblyEligible = [];
    const notEligible = [];

    for (const scheme of schemes) {
      const evalResult = evaluateSingleScheme(scheme, profile, language);
      const schemeObj = { ...scheme.toObject(), evaluation: evalResult };

      const st = evalResult.status.toLowerCase();
      if (st.includes('likely eligible') || st.includes('అర్హత ఉండే అవకాశం ఉంది') || st.includes('पात्र होने की संभावना')) {
        eligible.push({ ...schemeObj, eligibilityStatus: 'Eligible' });
      } else if (st.includes('not eligible') || st.includes('తక్కువ') || st.includes('न होने')) {
        notEligible.push({ ...schemeObj, eligibilityStatus: 'Not Eligible' });
      } else {
        possiblyEligible.push({ ...schemeObj, eligibilityStatus: 'Possibly Eligible' });
      }
    }

    res.json({
      success: true,
      singleScheme: false,
      summary: {
        totalEvaluated: schemes.length,
        eligibleCount: eligible.length,
        possiblyEligibleCount: possiblyEligible.length,
        notEligibleCount: notEligible.length,
      },
      eligible,
      possiblyEligible,
      notEligible,
    });
  } catch (error) {
    console.error('Eligibility check error:', error);
    res.status(500).json({ success: false, message: 'Eligibility check failed.' });
  }
};

module.exports = {
  getSchemes,
  getSchemeById,
  createScheme,
  updateScheme,
  deleteScheme,
  checkEligibility,
};
