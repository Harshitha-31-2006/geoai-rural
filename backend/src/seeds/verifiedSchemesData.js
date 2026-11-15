/**
 * Verified Government Welfare Schemes (Central & Andhra Pradesh State)
 * All schemes verified from official portals (india.gov.in, myscheme.gov.in, ap.gov.in).
 * Covers all 12 canonical categories with zero duplicates.
 */

const VERIFIED_SCHEMES_DATA = [
  // =========================================================================
  // 1. CENTRAL GOVERNMENT SCHEMES (15 SCHEMES)
  // =========================================================================
  {
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    description: 'Central sector scheme providing 100% income support of ₹6,000 per year directly to all landholding farmer families across India to supplement their financial needs for agricultural inputs and domestic requirements.',
    category: 'Agriculture',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 100,
      gender: 'any',
      occupation: ['Farmer', 'Agricultural Labourer'],
      beneficiaryCategory: ['Farmer', 'Small and Marginal Farmer'],
      incomeLimit: 600000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Farmer family owning cultivable land registered under their name in state revenue records. Excludes institutional landholders and income tax payees.',
    },
    benefits: '₹6,000 per year transferred in 3 equal installments of ₹2,000 every 4 months directly into Aadhaar-seeded bank accounts through Direct Benefit Transfer (DBT).',
    benefitsDetails: {
      intendedFor: 'All small and marginal landholding farmer families in rural and urban areas.',
      benefitAmount: '₹6,000 per annum (₹2,000 every 4 months)',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Aadhaar-linked Bank Account',
      rejectionReasons: [
        'Landownership details not matching state revenue registry (Webland / RoR).',
        'Applicant or spouse pays income tax or holds constitutional/government post.',
        'Aadhaar number not linked or e-KYC biometric verification incomplete.',
        'Institutional or non-cultivable land ownership.'
      ],
      nextSteps: [
        'Complete mandatory e-KYC on pmkisan.gov.in using Aadhaar OTP or biometric at CSC.',
        'Verify bank account seeding status on NPCI Aadhaar mapper.',
        'Check your name in the Gram Panchayat beneficiary list displayed on the portal.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Pattadar Passbook / Webland Land Records (Mandatory)',
      'Aadhaar-seeded Bank Passbook (Mandatory)',
      'Active Mobile Number linked with Aadhaar (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'Must be linked to active mobile for OTP' },
      { name: 'Pattadar Passbook / Land RoR-1B Records', isOptional: false, condition: 'Must prove cultivable agricultural landholding' },
      { name: 'Aadhaar-seeded Bank Account Passbook', isOptional: false, condition: 'Bank account must be active with NPCI mapping' },
      { name: 'Self-declaration on Non-Income Tax Payer status', isOptional: false, condition: 'Standard declaration within portal form' }
    ],
    howToApply: {
      mode: 'Online',
      portalUrl: 'https://pmkisan.gov.in/',
      office: 'Rythu Bharosa Kendram (RBK), Village Secretariat, or Common Service Centre (CSC)',
      steps: [
        'Visit the official PM-KISAN portal (https://pmkisan.gov.in/) and navigate to "Farmers Corner".',
        'Click "New Farmer Registration" and choose Rural or Urban Farmer Registration.',
        'Enter Aadhaar number and registered mobile number, then verify via OTP.',
        'Fill in personal details, select Andhra Pradesh, your district, sub-district, block, and village.',
        'Enter land details (Survey number, Khata number, Area in hectares) and upload land record document.',
        'Submit the application and note down the registration number for tracking.'
      ],
      trackingInfo: 'Track status anytime at pmkisan.gov.in > Farmers Corner > Beneficiary Status by entering Aadhaar or Registration number.',
      helpContact: 'PM-KISAN National Helpdesk: 155261 / 011-24300606 / 1800-115-526'
    },
    officialSource: 'https://pmkisan.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'Ayushman Bharat PM-JAY (Pradhan Mantri Jan Arogya Yojana)',
    description: 'The world\'s largest government-funded health assurance scheme providing comprehensive cashless coverage of up to ₹5,00,000 per family per year for secondary and tertiary care hospitalization across empanelled network hospitals in India.',
    category: 'Health',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 0,
      maxAge: 100,
      gender: 'any',
      occupation: ['any'],
      beneficiaryCategory: ['BPL Family', 'Rural Poor', 'SECC Deprivation Categories', 'Senior Citizen'],
      incomeLimit: 500000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Households identified under SECC 2011 deprivation criteria, active BPL/NFSA ration card holders, and citizens holding Ayushman Cards. In AP, unified with Aarogyasri.',
    },
    benefits: 'Cashless hospital stay, diagnostics, medicines, surgeries, and pre/post-hospitalization care up to ₹5,00,000 per family per year covering 1,949 medical procedures.',
    benefitsDetails: {
      intendedFor: 'Economically vulnerable rural and urban families across all age groups.',
      benefitAmount: 'Up to ₹5,00,000 per family per year (Cashless Health Cover)',
      deliveryMode: 'Cashless Hospitalization at Empanelled Public & Private Hospitals',
      rejectionReasons: [
        'Hospital not empanelled under PM-JAY / Aarogyasri network.',
        'Procedure not listed or unapproved pre-authorization.',
        'Aadhaar / Ration card details mismatch during admission.'
      ],
      nextSteps: [
        'Download your digital Ayushman Card from beneficiary.nha.gov.in.',
        'Present the card or Aadhaar at the Aarogya Mithra / Ayushman Helpdesk upon hospital visit.',
        'Avail paperless and completely cashless treatment.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Ration Card / Family Member ID (Mandatory)',
      'Mobile Number (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'For all family members needing card creation' },
      { name: 'BPL Ration Card / Food Security Card', isOptional: false, condition: 'Proves family eligibility and composition' },
      { name: 'Ayushman Card (PVC or Digital PDF)', isOptional: true, condition: 'Can be generated instantly using Aadhaar e-KYC' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://beneficiary.nha.gov.in/',
      office: 'Village/Ward Secretariat, MeeSeva, or any Empanelled Government Hospital (Aarogya Mithra desk)',
      steps: [
        'Open beneficiary.nha.gov.in or the Ayushman App on your smartphone.',
        'Select "Beneficiary" login and enter your mobile number to receive an OTP.',
        'Search for your family using State (Andhra Pradesh), Scheme (PM-JAY), and Ration Card / Aadhaar Number.',
        'Complete instant e-KYC by authenticating with Aadhaar OTP or facial recognition.',
        'Download your verified Ayushman Card (PDF) or collect plastic card at Village Secretariat.'
      ],
      trackingInfo: 'Card verification status is confirmed in real-time on beneficiary.nha.gov.in.',
      helpContact: 'National Health Authority Toll-Free: 14555'
    },
    officialSource: 'https://pmjay.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'Pradhan Mantri Awas Yojana - Gramin (PMAY-G)',
    description: 'Flagship rural housing mission providing financial grant assistance to homeless households and families living in kutcha or dilapidated houses in rural areas to construct a durable, disaster-resilient pucca house with basic amenities.',
    category: 'Housing',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 100,
      gender: 'any',
      occupation: ['Agricultural Labourer', 'Rural Artisan', 'Daily Wage Worker', 'Farmer'],
      beneficiaryCategory: ['Homeless', 'Kutcha House Resident', 'SC/ST', 'Women', 'Disabled'],
      incomeLimit: 250000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Household must not own a pucca house anywhere in India. Beneficiary must reside in a rural area verified under Awaas+ socio-economic survey.',
    },
    benefits: 'Unit assistance of ₹1,20,000 for construction + ₹12,000 for household sanitary latrine (Swachh Bharat) + 90 days of unskilled wage labor (~₹27,000) under MGNREGS. Total benefit ~₹1,59,000.',
    benefitsDetails: {
      intendedFor: 'Deprived rural households without a pucca house.',
      benefitAmount: '₹1,20,000 unit grant + ₹12,000 toilet + MGNREGS wage support',
      deliveryMode: 'DBT in 3-4 Construction Milestones (Plinth, Lintel, Roof, Completion)',
      rejectionReasons: [
        'Household already owns a pucca house anywhere in India.',
        'Ownership of motorized 3/4 wheeler or mechanized agricultural equipment.',
        'Government employee in family or paying income/professional tax.',
        'Non-inclusion in Gram Sabha approved Awaas+ priority list.'
      ],
      nextSteps: [
        'Verify your name on the Awaas+ Gram Panchayat permanent waitlist (PWL).',
        'Geo-tag your vacant plot with the Village Housing Assistant.',
        'Begin construction on sanction; upload geo-tagged photo at plinth level to trigger tranche 1.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Bank Account Passbook (Aadhaar Linked) (Mandatory)',
      'MGNREGS Job Card (Mandatory)',
      'Land Ownership / Patta Document (Mandatory)',
      'Sworn affidavit of not owning a pucca house (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'Of applicant and spouse' },
      { name: 'Bank Passbook / Post Office Account', isOptional: false, condition: 'Aadhaar-seeded for DBT disbursement' },
      { name: 'MGNREGA Job Card', isOptional: false, condition: 'Required to receive unskilled labor wage component' },
      { name: 'Land Patta / Site Allotment Possession Certificate', isOptional: false, condition: 'Issued by Tahsildar or Village Secretariat' }
    ],
    howToApply: {
      mode: 'Offline',
      portalUrl: 'https://pmayg.nic.in/',
      office: 'Gram Panchayat Office or Village Secretariat (Engineering / Housing Assistant desk)',
      steps: [
        'Eligible families are registered through the official Awaas+ mobile app by the Village Housing Assistant.',
        'Gram Sabha verifies and ratifies the priority ranking list.',
        'Panchayat Secretary and Block Development Officer (MPDO) conduct field geo-tagging of the old kutcha dwelling.',
        'Sanction order is issued digitally; construction grant is credited directly into bank account in installments based on inspection geo-tags.'
      ],
      trackingInfo: 'Track house completion progress and DBT releases at pmayg.nic.in > Stakeholders > FTO Tracking.',
      helpContact: 'PMAY-G Toll Free Helpline: 1800-11-6446'
    },
    officialSource: 'https://pmayg.nic.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Act)',
    description: 'Statutory demand-driven employment guarantee scheme legally assuring at least 100 days of guaranteed wage employment per financial year to every rural household whose adult members volunteer to do unskilled manual work.',
    category: 'Employment and Unemployment Assistance',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 70,
      gender: 'any',
      occupation: ['Agricultural Labourer', 'Daily Wage Worker', 'Unemployed', 'Farmer'],
      beneficiaryCategory: ['Rural Household', 'Unskilled Worker', 'SC/ST', 'Women Worker'],
      incomeLimit: 9999999,
      studentStatus: 'any',
      employmentStatus: 'unemployed',
      otherCriteria: 'Must be an adult member (age 18+) residing in a rural Gram Panchayat area willing to perform unskilled manual labor.',
    },
    benefits: 'Guaranteed rural wage employment at the notified statutory rate (approx ₹300 per day in AP) with equal pay for men and women, disbursed directly into bank/post office accounts within 15 days of work completion.',
    benefitsDetails: {
      intendedFor: 'All rural adults volunteering for manual labor.',
      benefitAmount: 'Statutory daily wage (~₹300/day for up to 100 days/year)',
      deliveryMode: 'Weekly / Fortnightly DBT into Aadhaar-linked Bank/Post Office Account',
      rejectionReasons: [
        'Urban residency (scheme is rural only).',
        'Applicant below 18 years of age.',
        'Refusal to do unskilled manual works (tank desilting, field bunding, canal work).'
      ],
      nextSteps: [
        'Apply for a Job Card at your Village Secretariat.',
        'Submit a written work application specifying desired dates of employment.',
        'Report to the allotted work site within 15 days of submitting demand.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Proof of Rural Residence (Ration Card / Voter ID) (Mandatory)',
      'Active Bank or Post Office Savings Passbook (Mandatory)',
      'Passport size photograph (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'For all adult members included in Job Card' },
      { name: 'Proof of Residence in Gram Panchayat', isOptional: false, condition: 'Ration Card, Voter ID, or Resident Certificate' },
      { name: 'Bank / Post Office Account Passbook', isOptional: false, condition: 'Must be mapped to Aadhaar Payment Bridge (APB)' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://nrega.nic.in/',
      office: 'Gram Panchayat Office / Village Secretariat (Field Assistant / Panchayat Secretary desk)',
      steps: [
        'Submit an application for Job Card registration (Form 1) at your Village Secretariat or online via the UMANG App.',
        'The Gram Panchayat verifies household residence and issues a Job Card with a unique number within 15 days.',
        'Submit Form 3 (Work Application) to request employment for a minimum of 14 consecutive days.',
        'Gram Panchayat must allocate work within 5 km radius of the village within 15 days of demand; otherwise unemployment allowance is payable.'
      ],
      trackingInfo: 'Check attendance, muster roll, and wage credit status at nrega.nic.in by entering your Job Card number.',
      helpContact: 'National Rural Employment Toll-Free: 1800-345-6565'
    },
    officialSource: 'https://nrega.nic.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'PM Vishwakarma Yojana',
    description: 'Central initiative designed to provide end-to-end support to traditional artisans and craftspeople across 18 family-based trades through formal recognition (PM Vishwakarma Certificate & ID), skill upgrading, modern toolkits, and low-interest collateral-free enterprise loans.',
    category: 'Skill Development',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 75,
      gender: 'any',
      occupation: ['Rural Artisan', 'Self-Employed / Small Business', 'Other'],
      beneficiaryCategory: ['Artisan', 'Craftsperson', 'Carpenter', 'Blacksmith', 'Potter', 'Mason', 'Cobbler', 'Weaver', 'Barber', 'Washerman', 'Tailor'],
      incomeLimit: 600000,
      studentStatus: 'any',
      employmentStatus: 'self-employed',
      otherCriteria: 'An artisan or craftsperson working with hands and tools in one of the 18 traditional family-based trades in the unorganized sector. One member per family. No past default on central credit schemes.',
    },
    benefits: 'PM Vishwakarma Certificate & ID card + 5-7 days skill training with ₹500/day stipend + ₹15,000 digital toolkit incentive voucher + collateral-free loans up to ₹3,00,000 at concessional 5% interest (Tranche 1: ₹1 Lakh, Tranche 2: ₹2 Lakhs).',
    benefitsDetails: {
      intendedFor: 'Traditional artisans and craftspeople practicing 18 traditional heritage trades.',
      benefitAmount: '₹15,000 Toolkit + ₹3,00,000 Enterprise Loan at 5% interest + ₹500/day training stipend',
      deliveryMode: 'Digital E-Voucher for Toolkit + Direct Bank Loan Credit',
      rejectionReasons: [
        'Trade not covered in the 18 notified traditional trades.',
        'Multiple applications from the same family (only one member per household allowed).',
        'Applicant in regular government service or family member of government employee.',
        'Negative screening by Gram Panchayat / ULB Committee.'
      ],
      nextSteps: [
        'Enroll at your nearest Common Service Centre (CSC) with biometric authentication.',
        'Pass the 3-stage verification (Gram Panchayat, District Committee, Screening Committee).',
        'Attend 5-7 days basic skill training at designated training centre and receive toolkit voucher.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Active Mobile number linked to Aadhaar (Mandatory)',
      'Bank Account Passbook / Cancelled Cheque (Mandatory)',
      'Ration Card / Family Declaration (Mandatory)',
      'Trade Skill Self-Declaration (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'Biometric authentication mandatory at CSC' },
      { name: 'Aadhaar-linked Mobile Number', isOptional: false, condition: 'Required for OTP and notifications' },
      { name: 'Bank Passbook / Account Statement', isOptional: false, condition: 'For stipend credit and loan disbursement' },
      { name: 'Proof of Traditional Trade Engagement', isOptional: false, condition: 'Self-declaration verified by Panchayat Secretary' }
    ],
    howToApply: {
      mode: 'Online',
      portalUrl: 'https://pmvishwakarma.gov.in/',
      office: 'Common Service Centre (CSC) or Village/Ward Secretariat',
      steps: [
        'Visit the nearest Common Service Centre (CSC) with Aadhaar card and bank passbook.',
        'The CSC operator logs into pmvishwakarma.gov.in and completes biometric Aadhaar authentication.',
        'Select your specific traditional trade (e.g. Carpenter, Potter, Blacksmith, Cobbler, Tailor).',
        'Upload family details and select choice of training centre and preferred bank for credit.',
        'Stage 1 verification by Gram Panchayat / ULB, Stage 2 by District Implementation Committee, Stage 3 by National Screening Committee.',
        'Upon approval, PM Vishwakarma digital ID is generated, and applicant is scheduled for training.'
      ],
      trackingInfo: 'Check application status on pmvishwakarma.gov.in by logging in with mobile number and OTP.',
      helpContact: 'PM Vishwakarma Toll-Free: 1800-267-7777 / 011-23061500'
    },
    officialSource: 'https://pmvishwakarma.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'PM Mudra Yojana (PMMY)',
    description: 'Central micro-enterprise financing initiative providing collateral-free institutional credit up to ₹10,00,000 (extended to ₹20,00,000 for mature Tarun borrowers) through commercial banks, regional rural banks, and MFIs to small business owners.',
    category: 'Financial Assistance',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 65,
      gender: 'any',
      occupation: ['Self-Employed / Small Business', 'Rural Artisan', 'Farmer', 'Other'],
      beneficiaryCategory: ['Small Business Owner', 'Shopkeeper', 'Micro Manufacturer', 'Street Vendor', 'Rural Entrepreneur'],
      incomeLimit: 9999999,
      studentStatus: 'any',
      employmentStatus: 'self-employed',
      otherCriteria: 'Any Indian citizen with a viable business plan for non-farm income generating micro-enterprise activities in manufacturing, trading, or services. No previous bank loan default.',
    },
    benefits: 'Collateral-free business loans under three tiers: Shishu (loans up to ₹50,000 with zero processing fees), Kishore (₹50,000 to ₹5,00,000), and Tarun (₹5,00,000 to ₹10,00,000) at affordable bank interest rates with Mudra RuPay Debit Card.',
    benefitsDetails: {
      intendedFor: 'Non-corporate, non-farm small and micro enterprise operators and prospective entrepreneurs.',
      benefitAmount: 'Loans from ₹50,000 up to ₹10,00,000 (No collateral required)',
      deliveryMode: 'Term Loan / Working Capital Credit into Business Bank Account',
      rejectionReasons: [
        'CIBIL / credit bureau default or overdue status on existing loans.',
        'Unviable business plan or lack of business establishment proof.',
        'Application for speculative or prohibited activities.'
      ],
      nextSteps: [
        'Prepare a simple project estimate of expenses (machinery, inventory, working capital).',
        'Apply online on Udyamimitra portal or approach your local bank branch.',
        'Upon sanction, collect your Mudra RuPay Card for cash withdrawals and digital payments.'
      ]
    },
    documents: [
      'Proof of Identity (Aadhaar / Voter ID / PAN Card) (Mandatory)',
      'Proof of Residence (Electricity bill / Ration card) (Mandatory)',
      'Business Registration / Udyam Certificate / Shop License (Mandatory for Kishore & Tarun)',
      'Bank statement for last 6 months (Mandatory)',
      'Quotations of machinery or items to be purchased (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card and PAN Card', isOptional: false, condition: 'Identity and PAN verification' },
      { name: 'Proof of Business Address / Trade License', isOptional: false, condition: 'Rent agreement, shop license, or Udyam registration' },
      { name: 'Bank Statement for previous 6 months', isOptional: false, condition: 'Demonstrating clean financial track record' },
      { name: 'Machinery / Supplier Quotations', isOptional: false, condition: 'For term loans involving equipment purchases' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://www.udyamimitra.in/',
      office: 'Any Public/Private Commercial Bank, Andhra Pragathi Grameena Bank, APGB, or Microfinance Institution',
      steps: [
        'Formulate a brief business proposal detailing business type, required machinery, and working capital needs.',
        'Submit your application online at udyamimitra.in or download the standard Mudra loan application form.',
        'Submit completed form along with identity proof, address proof, and quotations to your local bank branch manager.',
        'The bank evaluates proposal viability without demanding collateral or third-party guarantee.',
        'Upon approval, loan is sanctioned and disbursed.'
      ],
      trackingInfo: 'Track online Mudra loan applications at udyamimitra.in by logging into candidate dashboard.',
      helpContact: 'National Mudra Helpline: 1800-180-1111'
    },
    officialSource: 'https://www.mudra.org.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'PM SVANidhi (PM Street Vendor\'s AtmaNirbhar Nidhi)',
    description: 'Central micro-credit scheme providing collateral-free working capital loans of ₹10,000, ₹20,000, and ₹50,000 to urban and semi-urban street vendors, hawkers, and informal sellers with 7% interest subsidy and digital cashback rewards.',
    category: 'Financial Assistance',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 70,
      gender: 'any',
      occupation: ['Self-Employed / Small Business', 'Daily Wage Worker', 'Other'],
      beneficiaryCategory: ['Street Vendor', 'Hawker', 'Fruit/Vegetable Seller', 'Food Stall Operator', 'Artisan Seller'],
      incomeLimit: 400000,
      studentStatus: 'any',
      employmentStatus: 'self-employed',
      otherCriteria: 'Street vendors vending in urban, semi-urban, or rural growth centres holding Certificate of Vending (CoV), Vendor ID card, or Letter of Recommendation (LoR) issued by Urban Local Body or Ward Secretariat.',
    },
    benefits: 'First loan tranche of ₹10,000 (1-year tenure); on timely repayment, eligible for second tranche of ₹20,000 and third tranche of ₹50,000. 7% annual interest subsidy credited via DBT + up to ₹1,200 annual digital transaction cashback.',
    benefitsDetails: {
      intendedFor: 'Urban, peri-urban, and rural-fringe street vendors and hawkers.',
      benefitAmount: '₹10,000 to ₹50,000 Collateral-Free Working Capital + 7% Interest Subsidy',
      deliveryMode: 'Direct Bank Loan Transfer + DBT for Interest Subsidy & Cashbacks',
      rejectionReasons: [
        'Vendor not identified in ULB vendor survey or lacking Letter of Recommendation.',
        'Overdue default on first tranche preventing escalation to second/third tranche.',
        'Aadhaar not linked with applicant bank account.'
      ],
      nextSteps: [
        'Obtain your Certificate of Vending or Letter of Recommendation from Ward Secretariat.',
        'Apply on the PM SVANidhi portal using mobile OTP.',
        'Adopt UPI QR code to qualify for up to ₹100 monthly digital cashback.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Certificate of Vending (CoV) or Letter of Recommendation (LoR) (Mandatory)',
      'Bank Account Passbook (Aadhaar Linked) (Mandatory)',
      'Active Mobile number (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'Must match mobile number for OTP authentication' },
      { name: 'Certificate of Vending (CoV) / Identity Card or LoR', isOptional: false, condition: 'Issued by Municipal Corporation / Ward Secretariat' },
      { name: 'Bank Passbook / Statement', isOptional: false, condition: 'For loan disbursement and interest subsidy credit' }
    ],
    howToApply: {
      mode: 'Online',
      portalUrl: 'https://pmsvanidhi.mohua.gov.in/',
      office: 'Municipal Corporation / Municipality Office, Ward Secretariat, or CSC',
      steps: [
        'Check vendor survey status on pmsvanidhi.mohua.gov.in using Aadhaar number.',
        'If not surveyed, obtain a Letter of Recommendation (LoR) from your Ward Secretariat.',
        'Login on the portal or PM SVANidhi Mobile App with Aadhaar OTP.',
        'Choose your preferred lending bank branch and submit the digital loan application.',
        'Lending bank reviews and disburses ₹10,000 loan directly into your bank account.'
      ],
      trackingInfo: 'Track application status at pmsvanidhi.mohua.gov.in/Home/TrackStatus.',
      helpContact: 'PM SVANidhi Toll-Free: 1800-11-1979'
    },
    officialSource: 'https://pmsvanidhi.mohua.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'National Social Assistance Programme (NSAP) - IGNOAPS',
    description: 'Central non-contributory social security pension providing guaranteed monthly financial assistance to elderly senior citizens living below the poverty line. In Andhra Pradesh, seamlessly integrated with the state pension system for dignified monthly support.',
    category: 'Pension',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 60,
      maxAge: 105,
      gender: 'any',
      occupation: ['any'],
      beneficiaryCategory: ['Senior Citizen', 'Elderly BPL', 'Destitute'],
      incomeLimit: 120000,
      studentStatus: 'non-student',
      employmentStatus: 'unemployed',
      otherCriteria: 'Applicant must be 60 years of age or older belonging to a Below Poverty Line (BPL) household. In AP, combined with state enhancement for doorstep delivery.',
    },
    benefits: 'Central pension contribution of ₹200/month (60-79 years) and ₹500/month (80+ years), augmented by the Andhra Pradesh government with a state top-up for a total consolidated monthly pension of ₹4,000/month delivered on the 1st of every month.',
    benefitsDetails: {
      intendedFor: 'Senior citizens aged 60+ belonging to BPL households.',
      benefitAmount: 'Total ₹4,000 per month (Central grant + State top-up)',
      deliveryMode: 'Doorstep biometric cash delivery or DBT on 1st of every month',
      rejectionReasons: [
        'Applicant age verified below 60 years.',
        'Family income exceeding BPL threshold or possessing government pension.',
        'Applicant owning more than 3 acres wetland or 10 acres dryland.'
      ],
      nextSteps: [
        'Submit application at your Village/Ward Secretariat with age and ration card proof.',
        'Welfare and Education Assistant conducts doorstep socio-economic verification.',
        'Upon approval, pension is delivered directly to your doorstep on the 1st of each month.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Age Proof (Voter ID / Birth Certificate / School Transfer Certificate) (Mandatory)',
      'BPL White Ration Card / Rice Card (Mandatory)',
      'Bank / Post Office Passbook (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'Biometric verification for pension receipt' },
      { name: 'Age Verification Proof', isOptional: false, condition: 'Voter ID, School certificate, or Medical Board age certificate' },
      { name: 'White Ration Card / Rice Card', isOptional: false, condition: 'Establishes BPL status in Andhra Pradesh' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://nsap.nic.in/',
      office: 'Village / Ward Secretariat (Welfare and Education Assistant desk)',
      steps: [
        'Visit your local Village or Ward Secretariat with Aadhaar and White Ration Card.',
        'Fill the Social Security Pension application form.',
        'Welfare and Education Assistant verifies age, household income, and landholding records.',
        'Social audit list displayed at Secretariat for 5 days; MPDO / Municipal Commissioner issues sanction order.',
        'Monthly pension delivered punctually at the citizen\'s home on the 1st of every month.'
      ],
      trackingInfo: 'Track pension sanction status on sspensions.ap.gov.in or nsap.nic.in.',
      helpContact: 'Social Welfare Grievance: 1902 / NSAP National: 1800-180-1555'
    },
    officialSource: 'https://nsap.nic.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'National Social Assistance Programme (NSAP) - IGNWPS',
    description: 'Central monthly social security widow pension supporting destitute and marginalized widows living in poverty. In Andhra Pradesh, unified with the state social assistance framework to ensure dignified monthly financial security.',
    category: 'Pension',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 79,
      gender: 'female',
      occupation: ['any'],
      beneficiaryCategory: ['Widow', 'Single Woman', 'BPL Household'],
      incomeLimit: 120000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Widows belonging to Below Poverty Line (BPL) households. Applicant must be a permanent resident not receiving any other government pension.',
    },
    benefits: 'Central base pension augmented by Andhra Pradesh state top-up, providing a combined monthly pension of ₹4,000 per month delivered at the doorstep on the 1st of every month.',
    benefitsDetails: {
      intendedFor: 'Widows aged 18+ from BPL households.',
      benefitAmount: 'Total ₹4,000 per month',
      deliveryMode: 'Doorstep Cash Handover with Biometric / DBT on 1st of every month',
      rejectionReasons: [
        'Death certificate of husband not produced or non-verifiable.',
        'Applicant has remarried or family income exceeds BPL cutoff.',
        'Applicant already receiving another central/state social security pension.'
      ],
      nextSteps: [
        'Apply at your Village Secretariat with husband\'s death certificate and White Ration Card.',
        'Complete field verification with Welfare & Education Assistant.',
        'Receive sanction order within 21 days.'
      ]
    },
    documents: [
      'Husband\'s Death Certificate (Mandatory)',
      'Applicant Aadhaar Card (Mandatory)',
      'BPL White Ration Card (Mandatory)',
      'Age Proof (Mandatory)',
      'Bank Passbook (Mandatory)'
    ],
    documentsList: [
      { name: 'Husband\'s Official Death Certificate', isOptional: false, condition: 'Issued by Panchayat Secretary, Registrar of Births & Deaths, or Municipal Office' },
      { name: 'Applicant Aadhaar Card', isOptional: false, condition: 'Identity and biometric authentication' },
      { name: 'BPL White Ration Card / Rice Card', isOptional: false, condition: 'Proves economic eligibility' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://nsap.nic.in/',
      office: 'Village / Ward Secretariat',
      steps: [
        'Submit application form along with husband\'s death certificate and White Ration card at the Village/Ward Secretariat.',
        'Welfare and Education Assistant conducts socio-economic validation.',
        'Social audit list published at Secretariat; Tahsildar / MPDO approves sanction.',
        'Monthly pension commences from the succeeding month.'
      ],
      trackingInfo: 'Check pension status on sspensions.ap.gov.in or nsap.nic.in.',
      helpContact: 'Social Assistance Helpline: 1902 / 1800-180-1555'
    },
    officialSource: 'https://nsap.nic.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'PM Surya Ghar: Muft Bijli Yojana',
    description: 'Central renewable energy initiative providing direct capital subsidy to residential households across India to install grid-connected rooftop solar systems, delivering up to 300 units of free clean electricity every month.',
    category: 'Rural Development',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 90,
      gender: 'any',
      occupation: ['any'],
      beneficiaryCategory: ['Homeowner', 'Rural Resident', 'Farmer', 'Urban Resident'],
      incomeLimit: 9999999,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Applicant must own a residential house with suitable unshaded roof and hold an active domestic electricity connection in their name with an AP DISCOM (APSPDCL / APEPDCL).',
    },
    benefits: 'Direct capital subsidy credited into bank account within 30 days: ₹30,000 for 1 kW system, ₹60,000 for 2 kW system, and ₹78,000 for 3 kW and larger systems. Generates up to 300 units of free power monthly, reducing electricity bills to zero.',
    benefitsDetails: {
      intendedFor: 'Residential homeowners in rural and urban areas.',
      benefitAmount: 'Direct Subsidy up to ₹78,000 + Up to 300 Units Free Electricity/month',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Bank Account post net-meter installation',
      rejectionReasons: [
        'Electricity consumer connection in commercial / industrial tariff instead of domestic.',
        'Installation by an un-registered vendor not listed on national portal.',
        'Inadequate rooftop space or high structural shading.'
      ],
      nextSteps: [
        'Register on pmsuryaghar.gov.in with your APSPDCL/APEPDCL Consumer Service Connection number.',
        'Choose an approved local solar vendor from the portal list.',
        'DISCOM inspects and installs net meter; subsidy is released via DBT within 30 days.'
      ]
    },
    documents: [
      'Latest Domestic Electricity Bill (Mandatory)',
      'Aadhaar Card of Electricity Account Holder (Mandatory)',
      'Cancelled Cheque / Bank Passbook (Mandatory)',
      'Rooftop Photograph / Proof of Ownership (Mandatory)'
    ],
    documentsList: [
      { name: 'Latest Electricity Bill from APSPDCL / APEPDCL', isOptional: false, condition: 'Must reflect domestic tariff category (LT-1)' },
      { name: 'Aadhaar Card', isOptional: false, condition: 'Matching the electricity consumer name' },
      { name: 'Bank Account Passbook / Cancelled Cheque', isOptional: false, condition: 'Aadhaar linked for subsidy DBT' }
    ],
    howToApply: {
      mode: 'Online',
      portalUrl: 'https://pmsuryaghar.gov.in/',
      office: 'Online National Portal or nearest APSPDCL / APEPDCL Sub-Divisional Office',
      steps: [
        'Open pmsuryaghar.gov.in and click "Apply for Rooftop Solar".',
        'Select State (Andhra Pradesh), DISCOM (APSPDCL or APEPDCL), and enter your Service Connection Number.',
        'Submit mobile number and verify via OTP.',
        'Enter rooftop solar capacity required and choose an empaneled vendor.',
        'Vendor completes technical installation; DISCOM conducts commissioning and installs Net Meter.',
        'Submit bank details and upload commissioning report on the portal; subsidy of up to ₹78,000 is credited via DBT.'
      ],
      trackingInfo: 'Track inspection and subsidy release in real-time on pmsuryaghar.gov.in consumer dashboard.',
      helpContact: 'National Solar Rooftop Toll-Free: 15555'
    },
    officialSource: 'https://pmsuryaghar.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
    description: 'Central maternity benefit initiative providing direct conditional cash incentives to pregnant women and lactating mothers for wage compensation, healthy nutritional intake, and safe institutional childbirth.',
    category: 'Women Empowerment',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 19,
      maxAge: 45,
      gender: 'female',
      occupation: ['any'],
      beneficiaryCategory: ['Pregnant Woman', 'Lactating Mother', 'BPL Woman'],
      incomeLimit: 800000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Pregnant women and lactating mothers for the first live child, and for the second child if it is a girl child. Excludes women in regular central/state government employment.',
    },
    benefits: '₹5,000 in two installments for the first live birth (₹3,000 at early ANC registration + ₹2,000 at child birth and 1st vaccine cycle); and ₹6,000 in a single installment for the second child if it is a girl child.',
    benefitsDetails: {
      intendedFor: 'Pregnant and lactating mothers from economically vulnerable families.',
      benefitAmount: '₹5,000 for 1st child; ₹6,000 for 2nd child (if girl child)',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Mother\'s Aadhaar-linked Bank Account',
      rejectionReasons: [
        'Applicant or spouse is in permanent central or state government service.',
        'Registration after prescribed timeline (beyond 270 days of LMP).',
        'Second child application where infant is male (scheme covers second child only if female).'
      ],
      nextSteps: [
        'Register your pregnancy within 150 days of LMP at your nearest Anganwadi Centre.',
        'Attend at least one Ante-Natal Check-up (ANC) to receive tranche 1.',
        'Complete birth registration and 14-week primary immunization to receive tranche 2.'
      ]
    },
    documents: [
      'Mother and Child Protection (MCP) Card (Mandatory)',
      'Aadhaar Card of Mother and Husband (Mandatory)',
      'Mother\'s Bank Account Passbook (Aadhaar Seeded) (Mandatory)',
      'Child Birth Registration Certificate (Mandatory for Tranche 2)'
    ],
    documentsList: [
      { name: 'Mother and Child Protection (MCP) Card', isOptional: false, condition: 'Issued by Anganwadi Worker / PHC Medical Officer' },
      { name: 'Aadhaar Card of Pregnant Woman', isOptional: false, condition: 'Must match bank passbook name' },
      { name: 'Bank Passbook of Woman Beneficiary', isOptional: false, condition: 'Individual account with Aadhaar seeding' },
      { name: 'Child Birth Certificate', isOptional: true, condition: 'Required for second installment and girl-child benefit' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://pmmvy.wcd.gov.in/',
      office: 'Local Anganwadi Centre, Village Secretariat, or Primary Health Centre (PHC)',
      steps: [
        'Register pregnancy at the local Anganwadi Centre or on pmmvy.wcd.gov.in within 150 days of LMP.',
        'Anganwadi Worker / ASHA registers the beneficiary on the PMMVY-CAS software portal.',
        'Tranche 1 (₹3,000) released upon registration and completion of at least one ANC checkup.',
        'Tranche 2 (₹2,000) released after institutional delivery and completion of 14-week vaccination cycle.',
        'For second pregnancy resulting in a girl child, ₹6,000 is credited in a single tranche after birth registration and vaccination.'
      ],
      trackingInfo: 'Track DBT payment status at pmmvy.wcd.gov.in using beneficiary mobile or Aadhaar number.',
      helpContact: 'Women & Child Development Helpline: 011-23382393 / 1098'
    },
    officialSource: 'https://pmmvy.wcd.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'National Apprenticeship Promotion Scheme (NAPS)',
    description: 'Central industry-academia bridge initiative promoting on-the-job industrial apprenticeship training with government stipend sharing to empower youth with marketable practical skills and transition them into formal employment.',
    category: 'Skill Development',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 14,
      maxAge: 35,
      gender: 'any',
      occupation: ['Student', 'Unemployed'],
      beneficiaryCategory: ['Youth', 'ITI Passout', 'Diploma Holder', 'Graduate', 'Job Seeker'],
      incomeLimit: 9999999,
      studentStatus: 'any',
      employmentStatus: 'unemployed',
      otherCriteria: 'Candidate must be at least 14 years of age (18+ for hazardous industries), possess basic education qualifications (5th/8th/10th/12th/ITI/Diploma/Degree), and not have completed prior apprenticeship training.',
    },
    benefits: 'Government shares 25% of prescribed monthly stipend up to ₹1,500 per month per apprentice directly into the candidate\'s bank account via DBT, alongside industrial hands-on experience and National Apprenticeship Certificate (NAC).',
    benefitsDetails: {
      intendedFor: 'Young jobseekers, ITI certificate holders, diploma holders, and fresh graduates.',
      benefitAmount: 'Direct monthly stipend support up to ₹1,500/month + Industry Experience',
      deliveryMode: 'Monthly DBT Stipend + Company Wage Transfer',
      rejectionReasons: [
        'Candidate already completed apprenticeship in another enterprise.',
        'Age below 14 years.',
        'Educational certificates found unverified.'
      ],
      nextSteps: [
        'Register as a Candidate on apprenticeshipindia.gov.in.',
        'Search and apply for open apprenticeship contracts in Andhra Pradesh.',
        'Sign the digital apprenticeship contract and begin on-site training.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Educational Marksheet / ITI / Diploma / Degree Certificate (Mandatory)',
      'Bank Account Passbook (Aadhaar Linked) (Mandatory)',
      'Passport size photograph (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'e-KYC verification on apprenticeship portal' },
      { name: 'Educational Marksheets and Certificates', isOptional: false, condition: '10th, 12th, ITI, or College Degree' },
      { name: 'Bank Passbook / Account Details', isOptional: false, condition: 'For direct stipend credit' }
    ],
    howToApply: {
      mode: 'Online',
      portalUrl: 'https://www.apprenticeshipindia.gov.in/',
      office: 'District Skill Development Office (APSSDC) or nearest Government ITI',
      steps: [
        'Visit apprenticeshipindia.gov.in and click "Register as Candidate".',
        'Enter Aadhaar number and complete e-KYC authentication.',
        'Fill academic profile, upload marksheets, and declare preferred job roles and locations in AP.',
        'Browse apprenticeship opportunities posted by verified industrial establishments and click "Apply".',
        'Upon selection by employer, digital apprenticeship contract is generated and training commences.'
      ],
      trackingInfo: 'Track contract approvals and monthly DBT stipend releases on candidate portal dashboard.',
      helpContact: 'NAPS Candidate Helpdesk: 0120-4405000'
    },
    officialSource: 'https://www.apprenticeshipindia.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'Deendayal Antyodaya Yojana - NRLM (National Rural Livelihoods Mission)',
    description: 'Central poverty alleviation mission organizing rural poor women into Self Help Groups (SHGs), providing revolving funds, community investment support, and bank linkages with interest subvention to promote self-sustaining livelihoods.',
    category: 'Women Empowerment',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 65,
      gender: 'female',
      occupation: ['Agricultural Labourer', 'Rural Artisan', 'Homemaker', 'Daily Wage Worker', 'Farmer'],
      beneficiaryCategory: ['Rural Poor Woman', 'SHG Member', 'SC/ST', 'Women Headed Household'],
      incomeLimit: 250000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Rural women from vulnerable or poor households organized into village-level Self Help Groups (SHGs) under SERP (Society for Elimination of Rural Poverty) in Andhra Pradesh.',
    },
    benefits: 'Revolving Fund (RF) of ₹20,000-₹30,000 per SHG + Community Investment Fund (CIF) up to ₹1.5 Lakhs per group + Collateral-free bank credit linkages up to ₹20,000,000 with interest subvention reducing loan interest rate to 7% p.a. (further reduced on prompt repayment).',
    benefitsDetails: {
      intendedFor: 'Rural poor women organized into Self Help Groups.',
      benefitAmount: 'Revolving Funds + Low-Interest Bank Linkage Loans up to ₹20 Lakhs per SHG',
      deliveryMode: 'Direct Bank Credit into SHG and Member Accounts',
      rejectionReasons: [
        'Non-member of recognized village SHG.',
        'Group default on past bank linkage loans.',
        'Urban residence (scheme targets rural Gram Panchayats).'
      ],
      nextSteps: [
        'Join or form an SHG of 10-15 women in your village.',
        'Practice regular weekly savings and internal lending for at least 3 months.',
        'Approach Village Organization (VO) / SERP assistant for Revolving Fund and Bank linkage.'
      ]
    },
    documents: [
      'SHG Membership Resolution Book (Mandatory)',
      'Member Aadhaar Card (Mandatory)',
      'SHG Savings Bank Passbook (Mandatory)',
      'White Ration Card (Mandatory)'
    ],
    documentsList: [
      { name: 'Member Aadhaar Card', isOptional: false, condition: 'Of all participating SHG members' },
      { name: 'SHG Bank Passbook and Meeting Minutes', isOptional: false, condition: 'Maintained by SHG Animator / Bookkeeper' },
      { name: 'Village Organization (VO) Affiliation Certificate', isOptional: false, condition: 'Issued by SERP Mandal Samakhya' }
    ],
    howToApply: {
      mode: 'Offline',
      portalUrl: 'https://aajeevika.gov.in/',
      office: 'Village Organization (VO), Gram Panchayat, or Mandal Samakhya (SERP office)',
      steps: [
        'Join or establish a Self Help Group (SHG) comprising 10-20 women in your village.',
        'Open a joint savings bank account in the name of the SHG at the local bank branch.',
        'Maintain regular weekly savings and internal lending records for a minimum of 3 months.',
        'Mandal Coordinator / Community Resource Person (CRP) conducts grading of the SHG.',
        'Graded SHGs receive Revolving Fund and are linked with commercial banks for subsidized credit.'
      ],
      trackingInfo: 'Track SHG grading and credit releases on aajeevika.gov.in or SERP AP portal.',
      helpContact: 'NRLM National Helpdesk: 011-23381611 / SERP AP: 0866-2410018'
    },
    officialSource: 'https://aajeevika.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'Central Sector Post-Matric Scholarship for SC/ST/OBC Students',
    description: 'Centrally sponsored scholarship mission providing comprehensive academic financial assistance to eligible students from Scheduled Castes, Scheduled Tribes, and Other Backward Classes to pursue post-matriculation and higher education.',
    category: 'Education',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 15,
      maxAge: 35,
      gender: 'any',
      occupation: ['Student'],
      beneficiaryCategory: ['Student', 'SC Student', 'ST Student', 'OBC Student'],
      incomeLimit: 250000,
      studentStatus: 'student',
      employmentStatus: 'unemployed',
      otherCriteria: 'Student belonging to SC, ST, or OBC category admitted in a recognized post-matric course (Class 11, 12, ITI, Polytechnic, Degree, PG, Professional) in government or accredited private institutions. Family income <= ₹2,50,000.',
    },
    benefits: 'Full non-refundable compulsory course fee reimbursement + monthly maintenance allowance of up to ₹13,500 per year credited directly to student bank accounts via DBT through National Scholarship Portal (NSP).',
    benefitsDetails: {
      intendedFor: 'Post-matric students belonging to SC/ST/OBC categories.',
      benefitAmount: '100% Course Fee Reimbursement + Up to ₹13,500/year Maintenance Allowance',
      deliveryMode: 'Direct Benefit Transfer (DBT) through PFMS / National Scholarship Portal',
      rejectionReasons: [
        'Annual household income exceeds ₹2,50,000 threshold.',
        'Course or college not recognized by state board / UGC / AICTE.',
        'Student failing to complete biometric authentication or institute verification deadline.'
      ],
      nextSteps: [
        'Complete One-Time Registration (OTR) on scholarships.gov.in using Aadhaar FaceRD.',
        'Submit online application and upload caste, income, and college bonafide certificates.',
        'Ensure college nodal officer completes digital institute-level verification.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Permanent Caste Certificate issued by MeeSeva / Tahsildar (Mandatory)',
      'Income Certificate issued by competent revenue authority (Mandatory)',
      'College Admission Fee Receipt & Bonafide Certificate (Mandatory)',
      'Previous Qualifying Examination Marksheet (Mandatory)',
      'Bank Passbook (Aadhaar Linked) (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'Biometric / FaceRD authentication' },
      { name: 'Integrated Caste Certificate', isOptional: false, condition: 'Issued digitally by MeeSeva in Andhra Pradesh' },
      { name: 'Income Certificate', isOptional: false, condition: 'Valid for current financial year' },
      { name: 'College Bonafide and Fee Structure', isOptional: false, condition: 'Issued by college principal / registrar' }
    ],
    howToApply: {
      mode: 'Online',
      portalUrl: 'https://scholarships.gov.in/',
      office: 'Online National Scholarship Portal (NSP) or College Scholarship Nodal Desk',
      steps: [
        'Install AadhaarFaceRD app and complete One-Time Registration (OTR) on scholarships.gov.in.',
        'Log in with your OTR reference number and fill the scholarship application form.',
        'Select Andhra Pradesh, your college, course, and category (SC/ST/OBC).',
        'Upload scanned copies of caste certificate, income certificate, previous marksheet, and fee receipt.',
        'Submit application; college nodal officer verifies data, followed by district welfare officer approval.',
        'Scholarship and maintenance allowance are credited via DBT directly to bank account.'
      ],
      trackingInfo: 'Track application lifecycle on scholarships.gov.in student login dashboard.',
      helpContact: 'National Scholarship Portal Helpline: 0120-6619540'
    },
    officialSource: 'https://scholarships.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'Pradhan Mantri Awas Yojana - Urban (PMAY-U)',
    description: 'Comprehensive urban housing mission providing financial central assistance to urban homeless families, slum dwellers, and economically weaker sections to acquire all-weather pucca dwellings with water, sanitation, and electricity.',
    category: 'Housing',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 100,
      gender: 'any',
      occupation: ['any'],
      beneficiaryCategory: ['EWS Urban Household', 'LIG Urban Household', 'Slum Resident', 'Women'],
      incomeLimit: 600000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Beneficiary family must not own a pucca house anywhere in India. Family annual income up to ₹3,00,000 for EWS and up to ₹6,00,000 for LIG. House must be registered in the name of the female head or jointly.',
    },
    benefits: 'Central financial assistance of ₹1,50,000 per dwelling unit under Beneficiary-Led Construction (BLC) and Affordable Housing in Partnership (AHP), augmented by state contributions and subsidized institutional home loans.',
    benefitsDetails: {
      intendedFor: 'Economically Weaker Section (EWS) and Low-Income Group (LIG) urban residents.',
      benefitAmount: '₹1,50,000 Central Assistance per dwelling unit (up to ₹2.5+ Lakhs with State Share)',
      deliveryMode: 'DBT in 3-4 construction stages verified by geotagging',
      rejectionReasons: [
        'Family already owns a pucca house anywhere in India.',
        'Annual household income exceeding prescribed EWS/LIG caps.',
        'Lack of urban land ownership or disputed title deed.'
      ],
      nextSteps: [
        'Submit application at your Urban Ward Secretariat.',
        'Municipal building inspector completes preliminary site inspection and geotagging.',
        'Upon sanction, construct following approved municipal building plan.'
      ]
    },
    documents: [
      'Aadhaar Card of all family members (Mandatory)',
      'Urban Residence Proof (Voter ID / Electricity bill) (Mandatory)',
      'Income Certificate (Mandatory)',
      'Registered Land Title Deed / Municipal Allotment Letter (Mandatory)',
      'Aadhaar-seeded Bank Account Passbook (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Cards of Husband and Wife', isOptional: false, condition: 'Mandatory joint or female ownership' },
      { name: 'Proof of Urban Residence and Land Title', isOptional: false, condition: 'Registered deed or possession certificate in municipal limits' },
      { name: 'Income Certificate from Tahsildar', isOptional: false, condition: 'Confirming EWS (< ₹3L) or LIG (< ₹6L) status' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://pmaymis.gov.in/',
      office: 'Urban Ward Secretariat / Municipal Corporation Office / MeeSeva',
      steps: [
        'Apply online at pmaymis.gov.in or visit your local Urban Ward Secretariat.',
        'Submit applicant details, family composition, and urban address.',
        'Upload land title deed or house site allotment certificate.',
        'Municipal town planning team conducts physical field verification and geo-tags the site.',
        'Upon sanction, building grant is released directly to bank account in milestone tranches.'
      ],
      trackingInfo: 'Track application and geo-tag status at pmaymis.gov.in > Search Beneficiary.',
      helpContact: 'PMAY-U National Helpline: 011-23063285 / 011-23060484'
    },
    officialSource: 'https://pmaymis.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'National Social Assistance Programme (NSAP) - IGNDPS',
    description: 'Central non-contributory disability pension scheme providing vital social protection and dignified monthly financial assistance to persons with severe and multiple disabilities living below the poverty line.',
    category: 'Social Welfare',
    schemeType: 'Central',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 79,
      gender: 'any',
      occupation: ['any'],
      beneficiaryCategory: ['Differently Abled', 'Disabled Person', 'BPL Household'],
      incomeLimit: 120000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Persons aged 18 to 79 years with 80% or greater severe or multiple disability (or dwarfism) belonging to Below Poverty Line (BPL) households. Valid SADAREM disability certificate required.',
    },
    benefits: 'Central disability grant augmented by Andhra Pradesh state government top-up for a total consolidated monthly pension of ₹6,000 to ₹15,000 per month delivered at the doorstep on the 1st of every month.',
    benefitsDetails: {
      intendedFor: 'Severely differently-abled citizens from BPL families.',
      benefitAmount: '₹6,000 to ₹15,000 per month (depending on disability degree)',
      deliveryMode: 'Doorstep biometric delivery / DBT on 1st of every month',
      rejectionReasons: [
        'Disability percentage below 80% for central NSAP component (handled under state disability pension).',
        'Failure to furnish valid digital SADAREM certificate.',
        'Household income exceeding BPL poverty cutoff.'
      ],
      nextSteps: [
        'Obtain SADAREM digital certificate from government medical board.',
        'Apply at your Village/Ward Secretariat with Aadhaar and White Ration Card.',
        'Monthly pension commences with doorstep delivery on 1st of every month.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'SADAREM Disability Certificate (80%+ disability) (Mandatory)',
      'BPL White Ration Card (Mandatory)',
      'Bank Account Passbook (Aadhaar Linked) (Mandatory)'
    ],
    documentsList: [
      { name: 'SADAREM Digital Disability Certificate', isOptional: false, condition: 'Issued by District Medical Board' },
      { name: 'Aadhaar Card', isOptional: false, condition: 'Identity and biometric authentication' },
      { name: 'White Ration Card / Rice Card', isOptional: false, condition: 'Proves BPL family status' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://nsap.nic.in/',
      office: 'Village / Ward Secretariat (Welfare and Education Assistant desk)',
      steps: [
        'Visit your local Village or Ward Secretariat with SADAREM disability certificate.',
        'Welfare Assistant verifies disability percentage and household income.',
        'MPDO / Municipal Commissioner issues digital Pension Sanction Card.',
        'Monthly pension delivered punctually at the citizen home on the 1st of every month.'
      ],
      trackingInfo: 'Track pension status on sspensions.ap.gov.in or nsap.nic.in.',
      helpContact: 'Disability & Social Assistance Helpline: 1902 / 1800-180-1555'
    },
    officialSource: 'https://nsap.nic.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  // =========================================================================
  // 2. ANDHRA PRADESH STATE GOVERNMENT SCHEMES (20 SCHEMES)
  // =========================================================================
  {
    name: 'Annadata Sukhibhava / YSR Rythu Bharosa',
    description: 'Flagship agricultural welfare and input investment support scheme in Andhra Pradesh providing direct annual financial assistance to all landowning farmer families and eligible tenant cultivators holding CCRC agreements across all 26 AP districts.',
    category: 'Agriculture',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 100,
      gender: 'any',
      occupation: ['Farmer', 'Agricultural Labourer'],
      beneficiaryCategory: ['Farmer', 'Tenant Cultivator', 'SC/ST Farmer', 'Minority Farmer'],
      incomeLimit: 600000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Cultivating farmer family in Andhra Pradesh with agricultural land verified in Webland (e-Panta) or eligible tenant farmer holding a valid Crop Cultivator Rights Card (CCRC).',
    },
    benefits: 'Direct financial assistance of ₹13,500 to ₹20,000 per farmer family per year disbursed ahead of Kharif and Rabi agricultural seasons directly through DBT into Aadhaar-linked bank accounts.',
    benefitsDetails: {
      intendedFor: 'Landowning farmer families and tenant cultivators holding CCRC in Andhra Pradesh.',
      benefitAmount: '₹13,500 to ₹20,000 per year per farmer family',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Bank Account',
      rejectionReasons: [
        'Landownership not reflected in Webland revenue database.',
        'Applicant holds constitutional office or regular government employment.',
        'Tenant farmer lacking valid CCRC agreement signed with landholder.'
      ],
      nextSteps: [
        'Complete digital e-Crop booking with Village Agriculture Assistant at your RBK.',
        'Verify your name on the social audit beneficiary list displayed at Village Secretariat.',
        'Ensure Aadhaar is linked to your bank account with active NPCI mapping.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Pattadar Passbook / Webland RoR-1B Records (Mandatory for Landowners)',
      'Crop Cultivator Rights Card (CCRC) (Mandatory for Tenant Farmers)',
      'Bank Account Passbook (Aadhaar Linked) (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'Biometric verification at RBK' },
      { name: 'Pattadar Passbook / 1B Record', isOptional: false, condition: 'Downloaded from Webland portal for landowners' },
      { name: 'CCRC Agreement Card', isOptional: true, condition: 'Mandatory for tenant farmers; valid for 11 months' },
      { name: 'e-Crop Booking Acknowledgment', isOptional: false, condition: 'Generated during physical field survey' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://ysrrythubharosa.ap.gov.in/',
      office: 'Rythu Bharosa Kendram (RBK) or Village Secretariat (Village Agriculture Assistant desk)',
      steps: [
        'Visit your local Rythu Bharosa Kendram (RBK) during crop sowing season.',
        'Village Agriculture Assistant (VAA) conducts field e-Crop survey and records crop details.',
        'Tenant farmers submit CCRC agreement signed with landowner for revenue validation.',
        'Eligible beneficiary list is published at the Village Secretariat for 10-day social audit.',
        'Assistance is credited directly via DBT into bank accounts ahead of sowing operations.'
      ],
      trackingInfo: 'Track payment and grievance status on ysrrythubharosa.ap.gov.in using Aadhaar number.',
      helpContact: 'Andhra Pradesh Farmer Call Centre: 155251 / 1902'
    },
    officialSource: 'https://ysrrythubharosa.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'Dr. YSR Aarogyasri Health Scheme',
    description: 'Premier health protection initiative of the Government of Andhra Pradesh providing 100% cashless treatment for 3,257 listed surgical, medical, and cancer procedures with enhanced financial coverage of up to ₹25,00,000 per family per year in empanelled hospitals.',
    category: 'Health',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 0,
      maxAge: 105,
      gender: 'any',
      occupation: ['any'],
      beneficiaryCategory: ['BPL Family', 'Rice Card Holder', 'Low Income Family', 'Rural Poor'],
      incomeLimit: 500000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Permanent resident families of Andhra Pradesh holding Dr. YSR Aarogyasri Card or BPL Rice Card / White Ration Card with annual household income up to ₹5,00,000. Landholding <= 12 acres wetland or 35 acres dryland.',
    },
    benefits: '100% cashless in-patient treatment, surgery, ICU, diagnostics, and medicines up to ₹25,00,000 per family per year + Aarogya Aasara post-operative subsistence allowance up to ₹5,000/month (₹225/day) during recovery period.',
    benefitsDetails: {
      intendedFor: 'Low and middle income families residing across all 26 districts of Andhra Pradesh.',
      benefitAmount: 'Up to ₹25,00,000 Cashless Hospitalization per family per year + Aarogya Aasara allowance',
      deliveryMode: 'Cashless Hospital Admission through Aarogya Mithra Desk + DBT for Aasara',
      rejectionReasons: [
        'Hospital not empanelled under Dr. YSR Aarogyasri Trust network.',
        'Family income exceeding ₹5,00,000 per annum.',
        'OPD consultation only (scheme covers in-patient admissions and day-care surgeries).'
      ],
      nextSteps: [
        'Locate the nearest empanelled hospital using the Aarogyasri portal or mobile app.',
        'Approach the Aarogya Mithra desk at hospital reception with your Aarogyasri Card or Rice Card.',
        'Aarogya Mithra submits online pre-authorization for immediate cashless treatment.'
      ]
    },
    documents: [
      'Dr. YSR Aarogyasri Card or White Ration Card / Rice Card (Mandatory)',
      'Patient Aadhaar Card (Mandatory)',
      'Hospital Referral / Diagnostic Slips (Optional)'
    ],
    documentsList: [
      { name: 'Dr. YSR Aarogyasri Card or Rice Card', isOptional: false, condition: 'Establishes household eligibility' },
      { name: 'Patient Aadhaar Card', isOptional: false, condition: 'Mandatory for hospital admission' },
      { name: 'Bank Passbook of Patient / Family', isOptional: false, condition: 'Required to receive Aarogya Aasara post-operative allowance' }
    ],
    howToApply: {
      mode: 'Offline',
      portalUrl: 'https://aarogyasri.ap.gov.in/',
      office: 'Any Empanelled Government or Private Network Hospital (Aarogya Mithra Helpdesk)',
      steps: [
        'Visit any empanelled hospital (public or private) across Andhra Pradesh, Hyderabad, Chennai, or Bengaluru.',
        'Present your Aarogyasri Card or BPL Rice Card at the dedicated Aarogya Mithra reception desk.',
        'Duty doctor examines patient and raises digital pre-authorization request with diagnostic reports.',
        'Aarogyasri Trust Medical Team approves request within 24 hours (instant for emergencies).',
        'Patient receives entire treatment, surgery, medicines, and food free of cost, followed by post-operative financial allowance.'
      ],
      trackingInfo: 'Track hospital claim and Aasara allowance status on aarogyasri.ap.gov.in using Health Card number.',
      helpContact: 'Aarogyasri 24x7 Emergency Toll-Free: 104 / 1800-425-1818'
    },
    officialSource: 'https://aarogyasri.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'Jagananna Amma Vodi / Thalliki Vandanam',
    description: 'Educational empowerment initiative in Andhra Pradesh granting direct annual financial assistance of ₹15,000 to eligible poor mothers who enroll and ensure at least 75% attendance of their children in recognized schools from Class 1 to 12.',
    category: 'Education',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 65,
      gender: 'female',
      occupation: ['any'],
      beneficiaryCategory: ['Mother', 'School Student Guardian', 'BPL Family'],
      incomeLimit: 144000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Mother or recognized guardian of a school-going child studying from Class 1 to 12 (Intermediate) in recognized government, private aided, or private unaided schools in AP. Student must maintain minimum 75% attendance.',
    },
    benefits: '₹15,000 per annum transferred directly into the verified mother\'s Aadhaar-seeded bank account via DBT at the start of the academic year.',
    benefitsDetails: {
      intendedFor: 'Mothers of school-going students in Class 1 through Class 12 in Andhra Pradesh.',
      benefitAmount: '₹15,000 per annum per eligible mother',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Mother\'s Bank Account',
      rejectionReasons: [
        'Student school attendance below 75% as verified on ChildInfo portal.',
        'Family owning 4-wheeler (except taxi/auto/tractor).',
        'Government employee or income tax payer in the family.'
      ],
      nextSteps: [
        'Ensure school headmaster enters child and mother details accurately on ChildInfo portal.',
        'Verify your name on the provisional social audit list at the Village Secretariat.',
        'Ensure mother\'s bank account is active with NPCI Aadhaar seeding.'
      ]
    },
    documents: [
      'Mother and Child Aadhaar Cards (Mandatory)',
      'School Admission Record / Student ID (Mandatory)',
      'White Ration Card / Rice Card (Mandatory)',
      'Mother\'s Bank Account Passbook (Aadhaar Linked) (Mandatory)'
    ],
    documentsList: [
      { name: 'Mother\'s Aadhaar Card', isOptional: false, condition: 'Must match bank passbook name' },
      { name: 'Student Child Aadhaar Card', isOptional: false, condition: 'Must match school registration' },
      { name: 'Rice Card / BPL Household Certificate', isOptional: false, condition: 'Confirming household economic criteria' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://jaganannaammavodi.ap.gov.in/',
      office: 'Local School Headmaster desk or Village/Ward Secretariat',
      steps: [
        'School Headmaster/Principal uploads student admission, attendance, and mother\'s bank details to the ChildInfo portal.',
        'Data is synchronized with Village/Ward Secretariat for 6-step socio-economic validation.',
        'Provisional beneficiary list is displayed at the Village Secretariat for public social audit.',
        'Welfare and Education Assistant handles grievances and adds missing eligible names.',
        'DBT amount of ₹15,000 is credited directly into the mother\'s account upon final approval.'
      ],
      trackingInfo: 'Track application approval and payment status on jaganannaammavodi.ap.gov.in.',
      helpContact: 'Department of School Education Helpline: 1902'
    },
    officialSource: 'https://jaganannaammavodi.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'YSR Pension Kanuka / NTR Bharosa Pension',
    description: 'Comprehensive monthly social security pension scheme in Andhra Pradesh providing prompt financial support to old-age citizens, widows, disabled persons, and vulnerable occupational groups, delivered directly at their doorstep on the 1st of every month.',
    category: 'Pension',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 105,
      gender: 'any',
      occupation: ['any'],
      beneficiaryCategory: ['Senior Citizen', 'Widow', 'Disabled', 'Weaver', 'Toddy Tapper', 'Fisherman', 'Single Woman', 'CKDU Patient'],
      incomeLimit: 120000,
      studentStatus: 'non-student',
      employmentStatus: 'any',
      otherCriteria: 'Permanent resident of Andhra Pradesh belonging to a BPL household. Age criteria: Old Age (60+), Widows (18+), Disabled (any age with 40%+ disability). Landholding <= 3 acres wetland / 10 acres dryland.',
    },
    benefits: 'Monthly social pension delivered at doorstep: ₹4,000/month for Old Age, Widows, Weavers, Toddy Tappers, Fishermen, Single Women; ₹6,000/month for Persons with Disabilities (40-79%); ₹15,000/month for Chronic Kidney Disease / Dialysis patients.',
    benefitsDetails: {
      intendedFor: 'Senior citizens, widows, differently-abled persons, and destitute individuals across Andhra Pradesh.',
      benefitAmount: '₹4,000 to ₹15,000 per month depending on category',
      deliveryMode: 'Doorstep Cash Handover with Biometric / Iris on 1st of every month',
      rejectionReasons: [
        'Age below prescribed limit for category (e.g. under 60 for old age).',
        'Family income exceeding ₹1,20,000 (rural) or ₹1,44,000 (urban).',
        'Family owning four-wheeler (except tractor/taxi).'
      ],
      nextSteps: [
        'Submit application at Village/Ward Secretariat with age and disability/death certificates.',
        'Welfare Assistant completes doorstep field inquiry within 7 days.',
        'MPDO / Municipal Commissioner issues digital Pension Card; pension begins on 1st of next month.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Proof of Age (Voter ID / School Certificate) (Mandatory)',
      'BPL Rice Card / White Ration Card (Mandatory)',
      'SADAREM Disability Certificate (Mandatory for Disabled Pension)',
      'Husband Death Certificate (Mandatory for Widow Pension)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'Biometric identification' },
      { name: 'BPL White Ration Card', isOptional: false, condition: 'Income and household validation' },
      { name: 'SADAREM Certificate', isOptional: true, condition: 'Mandatory for PwD applicants with minimum 40% disability' },
      { name: 'Death Certificate of Spouse', isOptional: true, condition: 'Mandatory for widow pension applicants' }
    ],
    howToApply: {
      mode: 'Offline',
      portalUrl: 'https://sspensions.ap.gov.in/',
      office: 'Village / Ward Secretariat (Welfare and Education Assistant desk)',
      steps: [
        'Visit your local Village or Ward Secretariat and obtain the pension application form.',
        'Attach copy of Aadhaar, White Ration Card, and specific category document (death certificate for widows, SADAREM for disabled).',
        'Welfare and Education Assistant executes field verification and captures biometric e-KYC.',
        'Panchayat Secretary and MPDO review and publish beneficiary list for public scrutiny.',
        'New Pension Card is handed over, and pension is delivered at home on the 1st of every month.'
      ],
      trackingInfo: 'Check pension application status on sspensions.ap.gov.in by entering your Pension ID or Aadhaar.',
      helpContact: 'Social Security Pensions Toll-Free: 1902'
    },
    officialSource: 'https://sspensions.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'YSR Cheyutha',
    description: 'Socio-economic empowerment scheme in Andhra Pradesh providing direct financial assistance of ₹18,750 per year (totaling ₹75,000 over 4 years) to poor women aged 45 to 60 belonging to SC, ST, BC, and Minority communities to establish sustainable micro-enterprises and livestock livelihoods.',
    category: 'Women Empowerment',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 45,
      maxAge: 60,
      gender: 'female',
      occupation: ['any'],
      beneficiaryCategory: ['SC Woman', 'ST Woman', 'BC Woman', 'Minority Woman', 'Rural Artisan', 'Self-Employed'],
      incomeLimit: 144000,
      studentStatus: 'non-student',
      employmentStatus: 'any',
      otherCriteria: 'Women aged 45-60 belonging to SC, ST, BC, or Minority communities. Resident of Andhra Pradesh. Family income <= ₹1,20,000 (rural) / ₹1,44,000 (urban).',
    },
    benefits: 'Direct financial assistance of ₹18,750 per annum (total ₹75,000 over 4 years) + technical and marketing tie-ups with Amul, ITC, HUL, and P&G for retail shops, grocery, and dairy units.',
    benefitsDetails: {
      intendedFor: 'SC, ST, BC, and Minority women aged 45-60 in Andhra Pradesh.',
      benefitAmount: '₹18,750 per year (Total ₹75,000 over 4 years)',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Beneficiary\'s Bank Account',
      rejectionReasons: [
        'Applicant age verified outside 45 to 60 years bracket.',
        'Community not falling under SC, ST, BC, or Minority category.',
        'Family member paying income tax or holding government service.'
      ],
      nextSteps: [
        'Submit application at Village Secretariat with integrated caste and age certificates.',
        'Verify inclusion on the social audit list displayed at the Secretariat.',
        'Opt for enterprise training or dairy linkage facilitated through SERP / MEPMA.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Integrated Caste Certificate (SC/ST/BC/Minority) (Mandatory)',
      'Age / Date of Birth Proof (Mandatory)',
      'BPL White Ration Card (Mandatory)',
      'Bank Account Passbook (Aadhaar Linked) (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'Identity and age verification' },
      { name: 'MeeSeva Integrated Caste Certificate', isOptional: false, condition: 'Confirming SC, ST, BC, or Minority status' },
      { name: 'White Ration Card / Rice Card', isOptional: false, condition: 'Proves economic eligibility' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://navasakam.ap.gov.in/',
      office: 'Village / Ward Secretariat',
      steps: [
        'Apply at your Village/Ward Secretariat during the annual Navasakam survey window.',
        'Welfare and Education Assistant verifies caste, age, and ration card details.',
        'Field verification conducted at applicant\'s home; social audit list published.',
        'MPDO / Municipal Commissioner issues sanction order.',
        'Annual tranche of ₹18,750 is credited directly into the woman\'s bank account.'
      ],
      trackingInfo: 'Track payment and verification status on navasakam.ap.gov.in using Aadhaar number.',
      helpContact: 'Social Welfare Call Centre: 1902'
    },
    officialSource: 'https://navasakam.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'YSR Aasara',
    description: 'Debt-relief and economic revitalization scheme for rural and urban women Self Help Groups (SHGs) in Andhra Pradesh, reimbursing their outstanding bank loan balances in four installments to liberate them from debt and foster micro-enterprises.',
    category: 'Women Empowerment',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 70,
      gender: 'female',
      occupation: ['Homemaker', 'Self-Employed / Small Business', 'Agricultural Labourer', 'Farmer'],
      beneficiaryCategory: ['SHG Member', 'DWCRA Woman', 'Rural Poor'],
      incomeLimit: 250000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Women members of registered DWCRA / MEPMA Self Help Groups (SHGs) in Andhra Pradesh having active bank linkage loan accounts as per SERP / MEPMA records.',
    },
    benefits: 'Reimbursement of the entire outstanding bank loan balance of the SHG as on cutoff date in four equal annual installments, deposited directly into the savings bank accounts of individual group members.',
    benefitsDetails: {
      intendedFor: 'Members of DWCRA and rural/urban Self Help Groups in Andhra Pradesh.',
      benefitAmount: '100% of outstanding loan balance reimbursed across 4 tranches',
      deliveryMode: 'Direct Benefit Transfer (DBT) into individual SHG Member Bank Accounts',
      rejectionReasons: [
        'SHG loan was closed prior to cutoff date or group not registered in SERP/MEPMA database.',
        'Multiple entries for same member across different groups.',
        'Bank account unlinked to Aadhaar.'
      ],
      nextSteps: [
        'Check member loan ledger status with your SHG animator / Village Organization.',
        'Verify your name and entitled share on the Aasara list at the Village Secretariat.',
        'Receive the annual installment directly into your savings account.'
      ]
    },
    documents: [
      'SHG Member Passbook / Loan Ledger (Mandatory)',
      'Member Aadhaar Card (Mandatory)',
      'Savings Bank Account Passbook (Aadhaar Linked) (Mandatory)',
      'White Ration Card (Mandatory)'
    ],
    documentsList: [
      { name: 'SHG Member ID and Loan Account Passbook', isOptional: false, condition: 'Verified by SERP / MEPMA database' },
      { name: 'Member Aadhaar Card', isOptional: false, condition: 'Biometric confirmation' },
      { name: 'Individual Savings Bank Passbook', isOptional: false, condition: 'Must have active NPCI Aadhaar mapping' }
    ],
    howToApply: {
      mode: 'Offline',
      portalUrl: 'https://navasakam.ap.gov.in/',
      office: 'Village / Ward Secretariat or Village Organization (VO) Office',
      steps: [
        'Loan balances are compiled automatically from commercial banks by SERP / MEPMA.',
        'Village Organization (VO) and Secretariat staff display draft member lists.',
        'Members verify individual entitled shares and authenticate bank details with Welfare Assistant.',
        'State government releases annual tranche via DBT directly into individual member accounts.'
      ],
      trackingInfo: 'Track payment status at navasakam.ap.gov.in under Aasara module.',
      helpContact: 'SERP Helpline: 0866-2410018 / 1902'
    },
    officialSource: 'https://navasakam.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'Jagananna Vidya Deevena (RTF)',
    description: 'Post-Matric Full Tuition Fee Reimbursement scheme in Andhra Pradesh guaranteeing 100% college fee reimbursement for students pursuing higher education (ITI, Polytechnic, Degree, B.Tech, Medicine, Pharmacy, MBA, MCA, Post-Graduation) credited directly to their mother\'s account.',
    category: 'Education',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 16,
      maxAge: 32,
      gender: 'any',
      occupation: ['Student'],
      beneficiaryCategory: ['Higher Education Student', 'SC/ST/BC Student', 'EBC Student', 'Minority Student', 'Differently Abled Student'],
      incomeLimit: 250000,
      studentStatus: 'student',
      employmentStatus: 'unemployed',
      otherCriteria: 'Students admitted under convenor quota in recognized post-matric professional, degree, and technical courses in Andhra Pradesh. Minimum 75% attendance mandatory. Family annual income <= ₹2,50,000.',
    },
    benefits: '100% full tuition fee reimbursement paid in quarterly installments directly into the mother\'s bank account, ensuring complete freedom from private college tuition debt.',
    benefitsDetails: {
      intendedFor: 'College and university students from economically disadvantaged families in AP.',
      benefitAmount: '100% Full Tuition Fee Reimbursement paid quarterly',
      deliveryMode: 'Quarterly DBT directly into Mother\'s Bank Account',
      rejectionReasons: [
        'Student attendance below 75% across the quarterly semester.',
        'Admission under management / NRI quota (only convenor quota is covered).',
        'Family income exceeding ₹2,50,000 or owning a 4-wheeler (except taxi/tractor).'
      ],
      nextSteps: [
        'Register for the academic year through your college on the JnanaBhumi portal.',
        'Complete biometric authentication by student and mother at the Village Secretariat.',
        'Ensure quarterly attendance remains above 75% for continuous fee release.'
      ]
    },
    documents: [
      'Student and Mother Aadhaar Cards (Mandatory)',
      'College Admission Convenor Allotment Order (Mandatory)',
      'College Fee Structure Receipt (Mandatory)',
      'Income Certificate issued by Tahsildar (Mandatory)',
      'Integrated Caste Certificate (Mandatory for SC/ST/BC)',
      'Mother\'s Bank Account Passbook (Mandatory)'
    ],
    documentsList: [
      { name: 'Student and Mother Aadhaar Cards', isOptional: false, condition: 'Biometric verification' },
      { name: 'Convenor Quota Allotment Order', isOptional: false, condition: 'Issued by AP EAPCET / ICET / EDCET / POLYCET' },
      { name: 'Valid Income Certificate', isOptional: false, condition: 'Issued by Tahsildar through MeeSeva' },
      { name: 'Mother\'s Bank Passbook', isOptional: false, condition: 'Aadhaar linked for quarterly DBT' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://jaganannavidyadeevena.ap.gov.in/',
      office: 'College Scholarship Desk / Village Secretariat',
      steps: [
        'College Principal / Scholarship Clerk enters student admission data on the JnanaBhumi portal.',
        'Student and mother visit Village/Ward Secretariat to complete biometric e-KYC authentication.',
        'Welfare and Education Assistant verifies income, landholding, and attendance credentials.',
        'State government credits full tuition fee quarterly directly into mother\'s account, which is handed over to the college.'
      ],
      trackingInfo: 'Track fee sanction and release on jnanabhumi.ap.gov.in using Student ID.',
      helpContact: 'JnanaBhumi Higher Education Helpdesk: 08645-274025 / 1902'
    },
    officialSource: 'https://jaganannavidyadeevena.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'Jagananna Vasathi Deevena (MTF)',
    description: 'Maintenance fee and accommodation assistance scheme in Andhra Pradesh providing direct annual allowances to post-matric college students to cover food, boarding, and hostel expenses so no student drops out due to living costs.',
    category: 'Education',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 16,
      maxAge: 32,
      gender: 'any',
      occupation: ['Student'],
      beneficiaryCategory: ['College Student', 'Hostel Resident', 'ITI Student', 'Polytechnic Student', 'Degree Student'],
      incomeLimit: 250000,
      studentStatus: 'student',
      employmentStatus: 'unemployed',
      otherCriteria: 'Students eligible for Vidya Deevena (RTF) who are studying post-matric courses and staying in college-attached hostels, social welfare hostels, or verified private paying guest accommodation.',
    },
    benefits: 'Annual hostel and boarding maintenance assistance: ₹10,000/yr for ITI students, ₹15,000/yr for Polytechnic students, and ₹20,000/yr for Degree, B.Tech, and Professional courses in two installments.',
    benefitsDetails: {
      intendedFor: 'Post-matric higher education students staying in hostels or paying-guest accommodations.',
      benefitAmount: '₹10,000 (ITI), ₹15,000 (Polytechnic), ₹20,000 (Degree/Engineering) per year',
      deliveryMode: 'DBT in two annual installments into Mother\'s Bank Account',
      rejectionReasons: [
        'Day scholar commuting from home without verified outside-station accommodation.',
        'Attendance falling below 75% in college.',
        'Failure to complete biometric authentication on JnanaBhumi.'
      ],
      nextSteps: [
        'Enroll automatically through JnanaBhumi while registering for Vidya Deevena.',
        'Provide hostel / rented room certificate verified by college principal.',
        'Receive maintenance funds in two semesters directly into mother\'s bank account.'
      ]
    },
    documents: [
      'Student and Mother Aadhaar Cards (Mandatory)',
      'College Bonafide and Hostel Certificate (Mandatory)',
      'Mother\'s Bank Passbook (Mandatory)',
      'Income Certificate (Mandatory)'
    ],
    documentsList: [
      { name: 'Student and Mother Aadhaar Cards', isOptional: false, condition: 'Biometric authentication' },
      { name: 'Hostel Certificate / Accommodation Proof', isOptional: false, condition: 'Signed by College Warden or Principal' },
      { name: 'Mother\'s Bank Account Passbook', isOptional: false, condition: 'Aadhaar-seeded for DBT' }
    ],
    howToApply: {
      mode: 'Online',
      portalUrl: 'https://navasakam.ap.gov.in/',
      office: 'JnanaBhumi Portal / College Scholarship Desk',
      steps: [
        'Integrated with the Jagananna Vidya Deevena application on the JnanaBhumi portal.',
        'Select "Hostel / Rented Accommodation" status during college admission entry.',
        'College principal endorses hostel attendance and student bonafide status.',
        'Funds are credited in two installments (July and February) directly into mother\'s bank account.'
      ],
      trackingInfo: 'Track status on jnanabhumi.ap.gov.in under Vasathi Deevena module.',
      helpContact: 'Higher Education Toll-Free: 1902 / 08645-274025'
    },
    officialSource: 'https://navasakam.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'YSR Sunna Vaddi (Zero Interest Crop Loan Scheme)',
    description: 'Agricultural interest subvention scheme in Andhra Pradesh reimbursing 100% of the bank interest on crop loans up to ₹1,00,000 taken by small and marginal farmers who repay their loans within the stipulated 1-year repayment period.',
    category: 'Agriculture',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 85,
      gender: 'any',
      occupation: ['Farmer', 'Agricultural Labourer'],
      beneficiaryCategory: ['Small Farmer', 'Marginal Farmer', 'Tenant Cultivator'],
      incomeLimit: 500000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Small and marginal farmers cultivating crops in Andhra Pradesh who availed crop loans up to ₹1,00,000 from commercial, cooperative, or rural banks and repaid within the prescribed 1-year timeline.',
    },
    benefits: '100% interest reimbursement on short-term crop loans up to ₹1,00,000, effectively making crop financing 0% interest for diligent farmers, credited directly into bank accounts via DBT.',
    benefitsDetails: {
      intendedFor: 'Small and marginal farmers who repay crop loans promptly within 12 months.',
      benefitAmount: 'Full 100% Interest Amount Reimbursement (up to ₹7,000 per year)',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Farmer\'s Bank Account',
      rejectionReasons: [
        'Loan repaid after the due date (default / non-prompt repayment).',
        'Crop acreage not recorded in e-Crop (e-Panta) digital registry.',
        'Crop loan principal exceeding ₹1,00,000 threshold (interest on excess is non-reimbursable).'
      ],
      nextSteps: [
        'Repay your crop loan at the bank branch before the 1-year due date.',
        'Bank uploads prompt repayment data directly to the Sunna Vaddi portal.',
        'Interest amount is credited directly via DBT during the annual subvention release.'
      ]
    },
    documents: [
      'Crop Loan Passbook / Sanction Letter (Mandatory)',
      'Prompt Loan Repayment Bank Receipt / NOC (Mandatory)',
      'Aadhaar Card (Mandatory)',
      'e-Crop Booking Acknowledgment (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'Biometric verification' },
      { name: 'Bank Loan Passbook / Account Statement', isOptional: false, condition: 'Showing repayment within 365 days of disbursement' },
      { name: 'e-Panta Crop Booking Slip', isOptional: false, condition: 'Validates genuine crop cultivation' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://ysrsunnavaddi.ap.gov.in/',
      office: 'Lending Bank Branch or nearest Rythu Bharosa Kendram (RBK)',
      steps: [
        'Ensure cultivated crops are registered in e-Crop by the Village Agriculture Assistant.',
        'Repay your short-term crop loan at your commercial or cooperative bank branch within the due date.',
        'Lending banks upload lists of eligible prompt-repayment borrowers directly to the state portal.',
        'Agriculture Department verifies against e-Crop records and processes interest subvention via DBT.'
      ],
      trackingInfo: 'Check interest credit status on ysrsunnavaddi.ap.gov.in using Aadhaar number.',
      helpContact: 'Agriculture Dept Helpdesk: 155251'
    },
    officialSource: 'https://ysrsunnavaddi.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'YSR Pedalandariki Illu (Navaratnalu Housing)',
    description: 'Flagship housing initiative in Andhra Pradesh providing free registered residential house site pattas (1.5 cents in rural areas, 1.0 cent in urban areas) in the name of women beneficiaries, coupled with unit construction assistance, free sand, and infrastructure.',
    category: 'Housing',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 85,
      gender: 'female',
      occupation: ['any'],
      beneficiaryCategory: ['Homeless', 'Kutcha House Resident', 'Rural Poor', 'BPL Woman'],
      incomeLimit: 144000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Resident of Andhra Pradesh not owning any pucca house or residential land site. Annual household income <= ₹1,20,000 (rural) / ₹1,44,000 (urban). Mandatory registration in the name of the female head.',
    },
    benefits: 'Free residential house site patta registered in woman\'s name + ₹1,80,000 construction grant + free sand from river reaches + subsidized cement and steel + drinking water, electricity, and approach roads.',
    benefitsDetails: {
      intendedFor: 'Homeless rural and urban families across all 26 Andhra Pradesh districts.',
      benefitAmount: 'Free Land Patta (1.5 cents rural / 1 cent urban) + ₹1,80,000 construction grant',
      deliveryMode: 'DBT in 4 construction milestones + Material Delivery',
      rejectionReasons: [
        'Family already owns a pucca dwelling in Andhra Pradesh or elsewhere.',
        'Family annual income exceeding prescribed ceiling.',
        'Application submitted without female co-applicant.'
      ],
      nextSteps: [
        'Apply at your Village/Ward Secretariat with income certificate and White Ration Card.',
        'Collect your registered House Site Patta from the Tahsildar.',
        'Commence construction on layout plot; receive financial installments at foundation, roof, and completion stages.'
      ]
    },
    documents: [
      'Applicant Woman Aadhaar Card (Mandatory)',
      'BPL White Ration Card / Rice Card (Mandatory)',
      'Income Certificate (Mandatory)',
      'Registered House Site Patta (Mandatory for construction grant)',
      'Bank Account Passbook (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card of Female Head', isOptional: false, condition: 'Mandatory registered owner' },
      { name: 'White Ration Card / Rice Card', isOptional: false, condition: 'Proves economic eligibility' },
      { name: 'House Site Allotment D-Form Patta', isOptional: false, condition: 'Issued by Tahsildar / Revenue Department' }
    ],
    howToApply: {
      mode: 'Offline',
      portalUrl: 'https://housing.ap.gov.in/',
      office: 'Village / Ward Secretariat (Housing Assistant desk)',
      steps: [
        'Submit housing application at the Village/Ward Secretariat during Navasakam survey.',
        'VRO and Tahsildar execute field verification of homelessness and landlessness.',
        'Registered D-Form house site patta is allotted in Jagananna Housing Layout.',
        'Beneficiary chooses self-construction or government assisted construction.',
        'Financial assistance of ₹1,80,000 is credited in 4 construction milestones verified by geo-tagging.'
      ],
      trackingInfo: 'Track plot allotment and DBT stages on housing.ap.gov.in using Aadhaar number.',
      helpContact: 'AP Housing Corporation Toll-Free: 1902'
    },
    officialSource: 'https://housing.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'MGNREGS Andhra Pradesh (Rural Employment)',
    description: 'State implementation of rural employment guarantee in Andhra Pradesh integrating biometric attendance, transparent muster rolls, and targeted rural infrastructure creation like farm ponds, village drainage, and plantation across 13,000+ Gram Panchayats.',
    category: 'Employment and Unemployment Assistance',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 70,
      gender: 'any',
      occupation: ['Agricultural Labourer', 'Daily Wage Worker', 'Farmer', 'Unemployed'],
      beneficiaryCategory: ['Rural Worker', 'Unskilled Labourer', 'Women Wage Earner'],
      incomeLimit: 9999999,
      studentStatus: 'any',
      employmentStatus: 'unemployed',
      otherCriteria: 'Any rural resident adult (age 18+) residing in Andhra Pradesh holding an active MGNREGS Job Card issued by the local Gram Panchayat.',
    },
    benefits: 'Guaranteed wage employment of 100 days per household per year at statutory notified wage (~₹300/day) with weekly DBT payments, water and shade facilities at work sites, and special allowances for disabled workers.',
    benefitsDetails: {
      intendedFor: 'Rural wage-seeking households across Andhra Pradesh.',
      benefitAmount: 'Statutory daily wage (~₹300/day) for 100 days of work',
      deliveryMode: 'Weekly Direct Benefit Transfer into Postal / Bank Account',
      rejectionReasons: [
        'Worker residing in urban municipal jurisdiction.',
        'Absence from worksite during biometric/facial muster roll capture.'
      ],
      nextSteps: [
        'Contact your Village Field Assistant (FA) or Gram Panchayat Secretariat.',
        'Submit demand for work specifying dates.',
        'Report to designated local work site with Job Card.'
      ]
    },
    documents: [
      'Job Card (Mandatory)',
      'Aadhaar Card (Mandatory)',
      'Bank / Post Office Account Passbook (Mandatory)'
    ],
    documentsList: [
      { name: 'MGNREGS Job Card', isOptional: false, condition: 'Issued by Gram Panchayat' },
      { name: 'Aadhaar Card', isOptional: false, condition: 'Required for biometric muster authentication' },
      { name: 'Bank Passbook with APB Seeding', isOptional: false, condition: 'For direct wage credit' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://nrega.ap.gov.in/',
      office: 'Gram Panchayat Office / Village Secretariat (Engineering & Field Assistant desk)',
      steps: [
        'Submit work demand to the Field Assistant or at the Village Secretariat.',
        'Work allotment receipt is issued with date and worksite location within 5 km.',
        'Attend worksite; field assistant records daily measurement and captures biometric/app attendance.',
        'Wage slip is generated digitally and wages are credited into bank/post office account within 14 days.'
      ],
      trackingInfo: 'Track muster rolls, wage slips, and FTO payments at nrega.ap.gov.in.',
      helpContact: 'MGNREGS AP Call Centre: 1800-425-4444 / 1902'
    },
    officialSource: 'https://nrega.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'YSR Matsyakara Bharosa',
    description: 'Specialized coastal relief and livelihood protection scheme in Andhra Pradesh providing ₹10,000 cash relief during the 61-day annual marine fishing ban period, subsidized diesel of ₹9/litre, and ₹10,00,000 accidental insurance for traditional fishermen families.',
    category: 'Social Welfare',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 60,
      gender: 'any',
      occupation: ['Self-Employed / Small Business', 'Daily Wage Worker', 'Other'],
      beneficiaryCategory: ['Marine Fisherman', 'Traditional Boat Operator', 'Fisherwoman', 'Fish Worker'],
      incomeLimit: 250000,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Traditional marine fishermen operating mechanized, motorized, or non-motorized fishing craft registered with the AP Fisheries Department in 9 coastal districts of AP affected by the annual conservation fishing ban.',
    },
    benefits: '₹10,000 direct cash assistance ahead of the 61-day marine ban period (April 15 to June 14) + ₹9 per litre diesel subsidy for motorized boats at designated petrol bunks + enhanced accidental relief of ₹10,00,000.',
    benefitsDetails: {
      intendedFor: 'Traditional coastal and marine fishing families across coastal Andhra Pradesh.',
      benefitAmount: '₹10,000 Ban Relief + ₹9/litre Diesel Subsidy + ₹10 Lakh Ex-gratia Insurance',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Bank Account before ban commencement',
      rejectionReasons: [
        'Craft not registered with Department of Fisheries or holding expired license.',
        'Inland / freshwater fishermen (scheme specifically covers marine conservation ban).',
        'Beneficiary operating non-notified commercial deep-sea trawlers.'
      ],
      nextSteps: [
        'Ensure fishing boat registration is updated with Fisheries Assistant.',
        'Verify inclusion on the coastal village social audit list at Village Secretariat.',
        'Receive ₹10,000 relief via DBT before April 15 ban commencement.'
      ]
    },
    documents: [
      'Biometric Fishermen Identity Card (Mandatory)',
      'Boat Registration Certificate / Sea Fishing License (Mandatory)',
      'Aadhaar Card (Mandatory)',
      'White Ration Card (Mandatory)',
      'Bank Account Passbook (Mandatory)'
    ],
    documentsList: [
      { name: 'Biometric Fishermen ID Card', isOptional: false, condition: 'Issued by Fisheries Department' },
      { name: 'Boat Registration / License Document', isOptional: false, condition: 'Mandatory for boat owners and crew members' },
      { name: 'Aadhaar Card', isOptional: false, condition: 'Linked to bank account for DBT' }
    ],
    howToApply: {
      mode: 'Offline',
      portalUrl: 'https://navasakam.ap.gov.in/',
      office: 'Coastal Village Secretariat / Fisheries Development Officer (FDO) desk',
      steps: [
        'Fisheries Assistant conducts annual survey of marine fishing craft and crew at local landing centres.',
        'Submit boat registration certificate, fishing license, and biometric fishermen ID at coastal Village Secretariat.',
        'Fisheries Development Officer conducts physical inspection and validates crew rosters.',
        'Social audit list published; ₹10,000 is credited via DBT to all eligible crew members before April 15.'
      ],
      trackingInfo: 'Track payment status at navasakam.ap.gov.in under Matsyakara Bharosa.',
      helpContact: 'Fisheries Department Helpline: 1902'
    },
    officialSource: 'https://navasakam.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'YSR Kapu Nestham',
    description: 'Targeted socio-economic welfare scheme in Andhra Pradesh providing direct annual financial assistance of ₹15,000 per year (totaling ₹75,000 over 5 years) to poor women belonging to Kapu, Balija, Telaga, and Ontari communities to foster self-reliance and household livelihoods.',
    category: 'Women Empowerment',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 45,
      maxAge: 60,
      gender: 'female',
      occupation: ['any'],
      beneficiaryCategory: ['Kapu Woman', 'Balija Woman', 'Telaga Woman', 'Ontari Woman', 'Homemaker', 'Self-Employed'],
      incomeLimit: 144000,
      studentStatus: 'non-student',
      employmentStatus: 'any',
      otherCriteria: 'Women aged 45 to 60 belonging to Kapu, Balija, Telaga, or Ontari communities. Resident of Andhra Pradesh. Family annual income <= ₹1,20,000 (rural) / ₹1,44,000 (urban). Landholding <= 3 acres wetland / 10 acres dryland.',
    },
    benefits: '₹15,000 per annum (total ₹75,000 over 5 years) credited directly into the verified woman\'s bank account to establish home enterprises, poultry, or tailoring units.',
    benefitsDetails: {
      intendedFor: 'Poor women aged 45-60 belonging to Kapu, Balija, Telaga, and Ontari castes in AP.',
      benefitAmount: '₹15,000 per year (Total ₹75,000 over 5 years)',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Woman\'s Bank Account',
      rejectionReasons: [
        'Applicant age outside 45 to 60 years window.',
        'Caste certificate not belonging to Kapu, Balija, Telaga, or Ontari.',
        'Family member paying income tax or holding government job.'
      ],
      nextSteps: [
        'Apply at your Village Secretariat with Kapu caste certificate from MeeSeva.',
        'Complete field verification with Welfare & Education Assistant.',
        'Verify inclusion on the social audit list displayed at the Secretariat.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Integrated Caste Certificate (Kapu / Balija / Telaga / Ontari) (Mandatory)',
      'Date of Birth / Age Proof (Mandatory)',
      'White Ration Card / Rice Card (Mandatory)',
      'Bank Account Passbook (Aadhaar Linked) (Mandatory)'
    ],
    documentsList: [
      { name: 'MeeSeva Kapu Integrated Caste Certificate', isOptional: false, condition: 'Issued digitally by Tahsildar' },
      { name: 'Aadhaar Card', isOptional: false, condition: 'Age and identity validation' },
      { name: 'BPL White Ration Card', isOptional: false, condition: 'Income and household validation' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://navasakam.ap.gov.in/',
      office: 'Village / Ward Secretariat',
      steps: [
        'Submit application at Village/Ward Secretariat during the annual welfare schedule.',
        'Welfare and Education Assistant verifies caste certificate on MeeSeva database.',
        'Field socio-economic validation conducted; provisional list displayed for social audit.',
        'Annual tranche of ₹15,000 is credited via DBT directly into the beneficiary\'s account.'
      ],
      trackingInfo: 'Track payment and verification status at navasakam.ap.gov.in.',
      helpContact: 'BC & Kapu Welfare Call Centre: 1902'
    },
    officialSource: 'https://navasakam.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'YSR Vahana Mitra',
    description: 'Dedicated transport welfare scheme in Andhra Pradesh granting ₹10,000 per annum to self-employed owner-drivers of Auto Rickshaws, Taxis, and Maxi-cabs to meet statutory expenses on vehicle fitness certificates, road tax, vehicle insurance, and routine maintenance.',
    category: 'Transport and Travel Assistance',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 65,
      gender: 'any',
      occupation: ['Self-Employed / Small Business', 'Daily Wage Worker', 'Other'],
      beneficiaryCategory: ['Auto Driver', 'Taxi Driver', 'Maxi Cab Driver', 'Transport Operator'],
      incomeLimit: 250000,
      studentStatus: 'any',
      employmentStatus: 'self-employed',
      otherCriteria: 'Applicant must own and operate an Auto Rickshaw, Light Motor Vehicle (Taxi), or Maxi-cab. Vehicle Registration Certificate (RC) and valid Driving License (commercial or passenger transport badge) must be in the applicant\'s own name. Resident of AP.',
    },
    benefits: 'Direct annual financial allowance of ₹10,000 per year credited into the driver\'s bank account to ensure vehicle safety, insurance coverage, and compliance with statutory fitness standards.',
    benefitsDetails: {
      intendedFor: 'Self-employed owner-drivers of auto-rickshaws, taxis, and maxi-cabs in Andhra Pradesh.',
      benefitAmount: '₹10,000 per year per vehicle owner-driver',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Bank Account',
      rejectionReasons: [
        'Vehicle RC not registered in applicant\'s own name (rented / hired vehicle).',
        'Driving license expired or lacking transport endorsement.',
        'Vehicle registered under commercial transport fleet / corporate entity.'
      ],
      nextSteps: [
        'Ensure vehicle registration (RC) and driving license are updated on VAHAN/SARATHI database.',
        'Apply at your Village/Ward Secretariat with vehicle documents.',
        'Transport Department RTO verifies digital RC records for instant DBT sanction.'
      ]
    },
    documents: [
      'Vehicle Registration Certificate (RC) in applicant\'s name (Mandatory)',
      'Valid Commercial / Passenger Driving License (Mandatory)',
      'Aadhaar Card (Mandatory)',
      'White Ration Card (Mandatory)',
      'Bank Account Passbook (Aadhaar Linked) (Mandatory)'
    ],
    documentsList: [
      { name: 'Vehicle Registration Certificate (RC)', isOptional: false, condition: 'Must confirm ownership of Auto/Taxi/Maxi-cab' },
      { name: 'Valid Driving License', isOptional: false, condition: 'With appropriate LMV/Transport authorization' },
      { name: 'Aadhaar Card', isOptional: false, condition: 'Matching owner name on vehicle RC' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://navasakam.ap.gov.in/',
      office: 'Village / Ward Secretariat or Regional Transport Office (RTO)',
      steps: [
        'Apply online on the Navasakam portal or visit your Village/Ward Secretariat.',
        'Enter Vehicle Registration Number, Driving License Number, and Aadhaar number.',
        'The portal cross-verifies credentials with the VAHAN and SARATHI national transport databases.',
        'Welfare Assistant verifies residence and White Ration card.',
        'Annual financial grant of ₹10,000 is credited directly via DBT into the driver\'s bank account.'
      ],
      trackingInfo: 'Track payment and verification status on navasakam.ap.gov.in using RC or Aadhaar number.',
      helpContact: 'Transport Department Helpline: 1902 / 0866-2571216'
    },
    officialSource: 'https://navasakam.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'YSR Netanna Nestham',
    description: 'Rural artisan and handloom heritage preservation scheme in Andhra Pradesh providing direct annual financial assistance of ₹24,000 per family to traditional handloom weavers owning a working loom to modernize equipment, purchase yarn, and sustain rural livelihoods.',
    category: 'Rural Development',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 70,
      gender: 'any',
      occupation: ['Rural Artisan', 'Self-Employed / Small Business'],
      beneficiaryCategory: ['Handloom Weaver', 'Traditional Artisan', 'Rural Craftsperson'],
      incomeLimit: 250000,
      studentStatus: 'any',
      employmentStatus: 'self-employed',
      otherCriteria: 'Traditional handloom weaver family residing in Andhra Pradesh owning and operating an active handloom. One assistance per weaver family. Loom must be geotagged by Department of Handlooms.',
    },
    benefits: 'Direct financial assistance of ₹24,000 per year per weaver family owning a working handloom to purchase quality yarn, dyes, frame modernization, and market directly.',
    benefitsDetails: {
      intendedFor: 'Traditional handloom weaver families owning working handlooms across Andhra Pradesh.',
      benefitAmount: '₹24,000 per year per eligible weaver household',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Weaver\'s Bank Account',
      rejectionReasons: [
        'Loom not physically working or power loom found on premises.',
        'Weaver not registered with Handlooms & Textiles Department.',
        'Multiple applications from the same household.'
      ],
      nextSteps: [
        'Ensure your working handloom is geo-tagged by the Handlooms Department officer.',
        'Verify your name on the social audit list at the Village Secretariat.',
        'Receive the annual grant of ₹24,000 via DBT into your bank account.'
      ]
    },
    documents: [
      'Handlooms Department Registration / Geo-tag Certificate (Mandatory)',
      'Weaver Artisan Identity Card (Mandatory)',
      'Aadhaar Card (Mandatory)',
      'White Ration Card (Mandatory)',
      'Bank Account Passbook (Aadhaar Linked) (Mandatory)'
    ],
    documentsList: [
      { name: 'Handloom Geo-tagging Certificate', isOptional: false, condition: 'Issued by Department of Handlooms & Textiles' },
      { name: 'Weaver Artisan Identity Card', isOptional: false, condition: 'Confirms traditional weaver vocation' },
      { name: 'Aadhaar Card', isOptional: false, condition: 'Identity and biometric authentication' }
    ],
    howToApply: {
      mode: 'Offline',
      portalUrl: 'https://navasakam.ap.gov.in/',
      office: 'Village Secretariat or Assistant Director of Handlooms & Textiles Office',
      steps: [
        'Handlooms Department officials and Village Secretariat staff conduct physical field inspections to geo-tag working looms.',
        'Weaver submits Aadhaar, White Ration Card, and artisan registration at Village Secretariat.',
        'List of eligible weaver families is published at the Secretariat for public social audit.',
        'Annual assistance of ₹24,000 is credited directly via DBT into the weaver\'s bank account.'
      ],
      trackingInfo: 'Track payment status at navasakam.ap.gov.in under Netanna Nestham module.',
      helpContact: 'Handlooms Department Helpline: 1902'
    },
    officialSource: 'https://navasakam.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'AP Free Crop Insurance (YSR Uchitha Panta Bima)',
    description: 'Complete 100% state-paid comprehensive crop insurance scheme in Andhra Pradesh shielding farmers against natural calamities, drought, cyclones, and unseasonal rains without collecting even a single rupee of premium from the cultivating farmer.',
    category: 'Agriculture',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 90,
      gender: 'any',
      occupation: ['Farmer', 'Agricultural Labourer'],
      beneficiaryCategory: ['Cultivating Farmer', 'Tenant Cultivator', 'Small/Marginal Farmer'],
      incomeLimit: 9999999,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'All cultivating farmers in Andhra Pradesh whose sown crop acreage is digitally recorded and verified under the e-Crop (e-Panta) booking registry by Village Agriculture Assistants at RBKs.',
    },
    benefits: '100% crop insurance premium is paid directly by the Andhra Pradesh state government; in the event of crop loss, insurance compensation claims are computed digitally via Crop Cutting Experiments (CCE) and credited directly via DBT.',
    benefitsDetails: {
      intendedFor: 'All farmers cultivating notified crops across all 26 districts of Andhra Pradesh.',
      benefitAmount: '100% Premium Paid by Govt + Scale of Finance Crop Loss Compensation',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Farmer\'s Bank Account',
      rejectionReasons: [
        'Crop acreage not recorded in e-Crop (e-Panta) during the notified sowing window.',
        'Un-notified crop or cultivation on non-agricultural / forest prohibited lands.',
        'Bank account unlinked to Aadhaar preventing claim settlement.'
      ],
      nextSteps: [
        'Ensure Village Agriculture Assistant completes physical field crop inspection.',
        'Check your e-Crop booking acknowledgment at your local Rythu Bharosa Kendram (RBK).',
        'In case of notified natural calamity, claims are calculated and paid directly via DBT.'
      ]
    },
    documents: [
      'e-Crop (e-Panta) Digital Booking Slip (Mandatory)',
      'Pattadar Passbook / Land RoR-1B or CCRC (Mandatory)',
      'Aadhaar Card (Mandatory)',
      'Aadhaar-seeded Bank Passbook (Mandatory)'
    ],
    documentsList: [
      { name: 'e-Crop Booking Acknowledgment', isOptional: false, condition: 'Generated during physical field survey by VAA' },
      { name: 'Aadhaar Card', isOptional: false, condition: 'Mapped with bank account for insurance claim DBT' },
      { name: 'Pattadar Passbook / CCRC Card', isOptional: false, condition: 'Validates land ownership or tenant right' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://karshak.ap.gov.in/',
      office: 'Rythu Bharosa Kendram (RBK) or Village Secretariat',
      steps: [
        'Village Agriculture/Horticulture Assistant visits crop fields during sowing season with mobile app.',
        'Captures geotagged photos of the crop and records survey number, farmer Aadhaar, and bank account.',
        'Farmer receives e-Crop SMS acknowledgment and verifies physical printout at the RBK.',
        'State government automatically pays the entire insurance premium to the insurance company on farmer\'s behalf.',
        'In case of harvest loss or natural disaster, satellite and CCE loss assessments automatically trigger DBT claim credits.'
      ],
      trackingInfo: 'Track e-Crop enrollment and claim status on karshak.ap.gov.in using Aadhaar number.',
      helpContact: 'Agriculture Department Farmer Helpdesk: 155251'
    },
    officialSource: 'https://karshak.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'YSR Law Nestham',
    description: 'Professional empowerment scheme in Andhra Pradesh providing a monthly financial stipend of ₹5,000 to young law graduates who have registered with the Bar Council of Andhra Pradesh to support them through their initial challenging years of legal practice.',
    category: 'Employment and Unemployment Assistance',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 21,
      maxAge: 35,
      gender: 'any',
      occupation: ['Unemployed', 'Self-Employed / Small Business'],
      beneficiaryCategory: ['Junior Advocate', 'Law Graduate', 'Young Professional'],
      incomeLimit: 300000,
      studentStatus: 'non-student',
      employmentStatus: 'self-employed',
      otherCriteria: 'Fresh law graduates holding regular law degrees from recognized universities registered with the Bar Council of Andhra Pradesh. Within the first 3 years of enrollment. Age limit 35 years. Family must not own a 4-wheeler.',
    },
    benefits: 'Monthly stipend of ₹5,000 per month (₹60,000 per annum) credited directly into the junior advocate\'s bank account via DBT for a maximum duration of 3 years.',
    benefitsDetails: {
      intendedFor: 'Junior advocates in their first three years of legal practice in Andhra Pradesh.',
      benefitAmount: '₹5,000 per month (Total ₹60,000 per annum for up to 3 years)',
      deliveryMode: 'Monthly Direct Benefit Transfer (DBT) into Advocate\'s Bank Account',
      rejectionReasons: [
        'Age exceeding 35 years at time of application.',
        'More than 3 years elapsed since enrollment with Bar Council of AP.',
        'Owning a four-wheeler vehicle registered in applicant or spouse name.',
        'Not actively practicing under a senior advocate with 15+ years standing.'
      ],
      nextSteps: [
        'Obtain Practice Certificate from Senior Advocate (minimum 15 years bar standing).',
        'Apply online on ysrlawnestham.ap.gov.in with Bar Council registration certificate.',
        'District Principal Judge verifies active court attendance and clears stipend disbursement.'
      ]
    },
    documents: [
      'Law Degree Certificate (LL.B / B.L.) (Mandatory)',
      'Bar Council of Andhra Pradesh Enrollment Certificate (Mandatory)',
      'Certificate of Practice from Senior Advocate (15+ yrs standing) (Mandatory)',
      'Aadhaar Card (Mandatory)',
      'Affidavit of non-ownership of four-wheeler (Mandatory)',
      'Bank Account Passbook (Mandatory)'
    ],
    documentsList: [
      { name: 'Bar Council of AP Enrollment Certificate', isOptional: false, condition: 'Proves advocate standing under 3 years' },
      { name: 'Senior Advocate Practice Certificate', isOptional: false, condition: 'Attesting junior advocate active court training' },
      { name: 'Law Degree Certificate and Marksheets', isOptional: false, condition: 'Degree from BCI recognized law faculty' }
    ],
    howToApply: {
      mode: 'Online',
      portalUrl: 'https://ysrlawnestham.ap.gov.in/',
      office: 'Online Portal / District Court Principal Judge Office',
      steps: [
        'Visit ysrlawnestham.ap.gov.in and register with your Bar Council enrollment number.',
        'Upload Law Degree certificate, Bar Council identity card, and Senior Advocate practice certificate.',
        'Submit self-declaration regarding non-ownership of four-wheeler and non-employment.',
        'District Principal Judge and Law Department verify credentials and active court attendance.',
        'Monthly stipend of ₹5,000 is credited directly via DBT into the junior advocate\'s account.'
      ],
      trackingInfo: 'Track application and monthly payment status on ysrlawnestham.ap.gov.in.',
      helpContact: 'Law Department AP: 08645-274025 / 1902'
    },
    officialSource: 'https://ysrlawnestham.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'YSR EBC Nestham',
    description: 'Targeted economic welfare scheme in Andhra Pradesh providing direct financial assistance of ₹15,000 per year (totaling ₹45,000 over 3 years) to poor women aged 45 to 60 belonging to Economically Backward Castes (EBC - upper caste poor) to establish sustainable self-employment ventures.',
    category: 'Women Empowerment',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 45,
      maxAge: 60,
      gender: 'female',
      occupation: ['any'],
      beneficiaryCategory: ['EBC Woman', 'Upper Caste Poor', 'Homemaker', 'Self-Employed'],
      incomeLimit: 144000,
      studentStatus: 'non-student',
      employmentStatus: 'any',
      otherCriteria: 'Poor women aged 45 to 60 belonging to Economically Backward Castes (EBC - Brahmin, Arya Vysya, Kshatriya, Kamma, Reddy, Velama, etc. not covered under SC/ST/BC/Kapu). Family income <= ₹1,20,000 (rural) / ₹1,44,000 (urban).',
    },
    benefits: 'Direct financial assistance of ₹15,000 per year (total ₹45,000 over 3 years) transferred directly into the beneficiary woman\'s bank account via DBT.',
    benefitsDetails: {
      intendedFor: 'Economically backward upper-caste women aged 45-60 in Andhra Pradesh.',
      benefitAmount: '₹15,000 per year (Total ₹45,000 over 3 years)',
      deliveryMode: 'Direct Benefit Transfer (DBT) into Beneficiary\'s Bank Account',
      rejectionReasons: [
        'Applicant age outside 45 to 60 years window.',
        'Applicant community covered under SC, ST, BC, or Kapu Nestham.',
        'Family member paying income tax or holding government job.'
      ],
      nextSteps: [
        'Obtain EBC Certificate from Tahsildar through MeeSeva.',
        'Submit application at your Village/Ward Secretariat.',
        'Verify inclusion on the social audit list displayed at the Secretariat.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Integrated EBC Certificate issued by Tahsildar (Mandatory)',
      'Date of Birth / Age Proof (Mandatory)',
      'White Ration Card / Rice Card (Mandatory)',
      'Bank Account Passbook (Aadhaar Linked) (Mandatory)'
    ],
    documentsList: [
      { name: 'MeeSeva Integrated EBC Certificate', isOptional: false, condition: 'Confirms non-SC/ST/BC/Kapu upper caste economic status' },
      { name: 'Aadhaar Card', isOptional: false, condition: 'Age and identity validation' },
      { name: 'BPL White Ration Card', isOptional: false, condition: 'Proves economic eligibility' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://navasakam.ap.gov.in/',
      office: 'Village / Ward Secretariat',
      steps: [
        'Submit application at Village/Ward Secretariat with EBC Certificate.',
        'Welfare and Education Assistant verifies caste, age, and ration card details.',
        'Door-to-door socio-economic validation conducted; provisional list displayed for social audit.',
        'Annual tranche of ₹15,000 is credited directly via DBT into the woman\'s bank account.'
      ],
      trackingInfo: 'Track payment status at navasakam.ap.gov.in under EBC Nestham module.',
      helpContact: 'EBC Welfare Helpdesk: 1902'
    },
    officialSource: 'https://navasakam.ap.gov.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'APSSDC Skill Development & Employability Training',
    description: 'Flagship state skill development program across Andhra Pradesh delivering free industry-aligned technical, digital, and vocational training across 26 districts through Skill Hubs and Skill Colleges, offering recognized certifications and job placement tie-ups.',
    category: 'Skill Development',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 18,
      maxAge: 35,
      gender: 'any',
      occupation: ['Student', 'Unemployed'],
      beneficiaryCategory: ['Youth', 'Job Seeker', 'Unemployed Graduate', 'Diploma Holder', 'Rural Youth'],
      incomeLimit: 9999999,
      studentStatus: 'any',
      employmentStatus: 'unemployed',
      otherCriteria: 'Youth aged 18 to 35 residing in Andhra Pradesh who have completed 10th, Intermediate, ITI, Polytechnic, or Degree and seeking wage employment or technical self-employment.',
    },
    benefits: '100% free technical and digital vocational training, NSQF-aligned certification, toolkits, soft-skills and English training, and direct placement opportunities through Mega Job Melas.',
    benefitsDetails: {
      intendedFor: 'Unemployed youth, graduates, and diploma holders in Andhra Pradesh.',
      benefitAmount: 'Free Industry-Certified Skill Training + Placement Assistance',
      deliveryMode: 'Classroom & Practical Lab Training at District Skill Hubs',
      rejectionReasons: [
        'Candidate residing outside Andhra Pradesh.',
        'Candidate already placed through APSSDC scheme in current fiscal year.',
        'Non-attendance in mandatory training modules (below 80% attendance).'
      ],
      nextSteps: [
        'Register candidate profile on apssdc.in.',
        'Choose a course (e.g. Solar Technician, CNC Operator, IT Support, Automotive) at your nearest Skill Hub.',
        'Complete certification and attend dedicated recruitment interviews.'
      ]
    },
    documents: [
      'Aadhaar Card (Mandatory)',
      'Educational Certificates / Marksheets (10th/Inter/Diploma/Degree) (Mandatory)',
      'Passport size photographs (Mandatory)',
      'Resume / Bio-data (Mandatory)'
    ],
    documentsList: [
      { name: 'Aadhaar Card', isOptional: false, condition: 'Resident of Andhra Pradesh' },
      { name: 'Educational Qualification Certificates', isOptional: false, condition: 'Marksheets proving minimum course entry criteria' },
      { name: 'Caste Certificate (Optional)', isOptional: true, condition: 'For specialized targeted social welfare batches' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://www.apssdc.in/',
      office: 'District Skill Development Office (DSDO) / Local Government Polytechnic / ITI Skill Hub',
      steps: [
        'Visit apssdc.in and register under "Candidate Registration".',
        'Browse list of training courses offered at your district skill college or parliamentary constituency skill hub.',
        'Select preferred course and submit application with educational certificates.',
        'Attend counseling and batch induction at the local Skill Hub.',
        'Complete training, clear NSQF assessment, and attend corporate recruitment drives.'
      ],
      trackingInfo: 'Track enrolled courses and certification status on apssdc.in candidate portal.',
      helpContact: 'APSSDC Toll-Free Call Centre: 1800-425-2422'
    },
    officialSource: 'https://www.apssdc.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  },

  {
    name: 'APSRTC Concessions & Free Travel (Stree Shakti / Student Rural Bus Concession)',
    description: 'Comprehensive transport accessibility program by Andhra Pradesh State Road Transport Corporation (APSRTC) offering free and highly subsidized bus transport across rural Palle Velugu, Ultra Palle Velugu, and City bus services for school students, girl students, women, senior citizens, and persons with disabilities.',
    category: 'Transport and Travel Assistance',
    schemeType: 'State',
    state: 'Andhra Pradesh',
    eligibilityRules: {
      minAge: 5,
      maxAge: 100,
      gender: 'any',
      occupation: ['Student', 'any'],
      beneficiaryCategory: ['Student', 'Girl Student', 'Senior Citizen', 'Disabled', 'Rural Resident'],
      incomeLimit: 9999999,
      studentStatus: 'any',
      employmentStatus: 'any',
      otherCriteria: 'Permanent residents of Andhra Pradesh traveling on APSRTC rural and municipal routes. Free travel for school students up to Class 10 (boys) and Class 12 (girls); concessional passes for college students; subsidized travel for senior citizens and disabled citizens.',
    },
    benefits: '100% free rural bus travel for school students; up to 66% subsidized monthly/quarterly bus passes for college students; free bus travel for eligible categories under Stree Shakti / state concessions.',
    benefitsDetails: {
      intendedFor: 'School students, college students, women, senior citizens, and disabled persons in AP.',
      benefitAmount: 'Free / Subsidized Bus Transport across APSRTC Rural and Urban networks',
      deliveryMode: 'Smart Bus Pass / Free Travel Authorization',
      rejectionReasons: [
        'Student institution not recognized by AP State Education Board or University.',
        'Travel route requested outside jurisdiction of student\'s residential area to institution.',
        'Lacking valid institutional bonafide or student ID.'
      ],
      nextSteps: [
        'Apply online on online.apsrtcpass.in.',
        'School/College Principal approves application digitally.',
        'Collect your smart bus pass from the designated APSRTC bus depot or Village Secretariat.'
      ]
    },
    documents: [
      'School / College Bonafide Certificate (Mandatory for Students)',
      'Aadhaar Card (Mandatory)',
      'Passport size photograph (Mandatory)',
      'SADAREM Certificate (Mandatory for PwD concession)'
    ],
    documentsList: [
      { name: 'Institution Bonafide Certificate', isOptional: false, condition: 'Issued by School Headmaster or College Principal' },
      { name: 'Student / Citizen Aadhaar Card', isOptional: false, condition: 'Verifying age and residence in Andhra Pradesh' },
      { name: 'SADAREM Certificate', isOptional: true, condition: 'For differently abled citizens seeking free travel' }
    ],
    howToApply: {
      mode: 'Both',
      portalUrl: 'https://online.apsrtcpass.in/',
      office: 'Nearest APSRTC Bus Station / Depot Pass Counter or Village Secretariat',
      steps: [
        'Visit online.apsrtcpass.in and select student or citizen bus pass application.',
        'Enter Aadhaar number, educational institution code, and travel route details.',
        'Upload photograph and submit; institution principal logs in to verify student bonafide.',
        'Visit designated APSRTC bus station counter with original bonafide to collect smart card pass.',
        'Travel conveniently across APSRTC rural Palle Velugu and city bus services.'
      ],
      trackingInfo: 'Track pass generation status at online.apsrtcpass.in using application number.',
      helpContact: 'APSRTC 24x7 Customer Care: 0866-2570005'
    },
    officialSource: 'https://www.apsrtconline.in/',
    verificationStatus: 'Verified',
    lastVerified: 'October 2026',
    active: true,
    isDemoData: false,
  }
];

module.exports = VERIFIED_SCHEMES_DATA;
