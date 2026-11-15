const Scheme = require('../models/Scheme.js');
const GovernmentTeam = require('../models/GovernmentTeam.js');
const AP_GOVERNMENT_SCHEMES = require('../seeds/verifiedSchemesData.js');

const AP_TEAMS_DATA = [
  {
    name: 'Water Resources Emergency Division - Krishna',
    department: 'Water Resources Department',
    district: 'Krishna',
    area: 'Vijayawada, Machilipatnam, Gudivada, Vuyyuru',
    officer: 'Sri. K. Ramesh Naidu, Executive Engineer',
    contact: '+91-9440901234',
    email: 'wrd.krishna@ap.gov.in',
    status: 'Active',
    isDemoData: false,
  },
  {
    name: 'Roads & Buildings Rapid Maintenance Unit - Guntur',
    department: 'Roads & Buildings (R&B)',
    district: 'Guntur',
    area: 'Guntur Urban, Tenali, Mangalagiri, Amaravati',
    officer: 'Sri. P. Venkata Subbaiah, Deputy EE',
    contact: '+91-9440902345',
    email: 'rb.guntur@ap.gov.in',
    status: 'Active',
    isDemoData: false,
  },
  {
    name: 'APSPDCL Rural Power Distribution Wing - Tirupati',
    department: 'APSPDCL / Electricity',
    district: 'Tirupati',
    area: 'Tirupati Rural, Chandragiri, Srikalahasti',
    officer: 'Smt. D. Sunitha Devi, Divisional Engineer',
    contact: '+91-9440903456',
    email: 'elec.tirupati@ap.gov.in',
    status: 'Active',
    isDemoData: false,
  },
  {
    name: 'Panchayat Raj & Rural Sanitation Task Force - Kurnool',
    department: 'APSSWMS / Sanitation & Panchayat Raj',
    district: 'Kurnool',
    area: 'Kurnool, Nandyal, Dhone, Adoni Mandals',
    officer: 'Sri. M. Somasekhar Reddy, District Panchayat Officer',
    contact: '+91-9440904567',
    email: 'sanitation.kurnool@ap.gov.in',
    status: 'Active',
    isDemoData: false,
  },
  {
    name: 'District Health & Family Welfare Task Unit - Visakhapatnam',
    department: 'Health & Family Welfare',
    district: 'Visakhapatnam',
    area: 'Anakapalli, Bheemunipatnam, Pendurthi, Gajuwaka',
    officer: 'Dr. C. Anasuya, District Medical & Health Officer',
    contact: '+91-9440905678',
    email: 'health.visakhapatnam@ap.gov.in',
    status: 'Active',
    isDemoData: false,
  },
  {
    name: 'Samagra Shiksha Rural Education Wing - East Godavari',
    department: 'School Education',
    district: 'East Godavari',
    area: 'Rajahmundry, Kakinada, Amalapuram Mandals',
    officer: 'Sri. G. Satyanarayana, District Educational Officer',
    contact: '+91-9440906789',
    email: 'education.eastgodavari@ap.gov.in',
    status: 'Active',
    isDemoData: false,
  },
];

/**
 * Initializes default Andhra Pradesh governance data if collections are empty.
 */
const initData = async () => {
  try {
    const schemeCount = await Scheme.countDocuments();
    if (schemeCount === 0) {
      console.log('🌱 Initializing Scheme collection with authentic Andhra Pradesh Government welfare schemes...');
      await Scheme.insertMany(AP_GOVERNMENT_SCHEMES);
      console.log(`✅ Successfully seeded ${AP_GOVERNMENT_SCHEMES.length} Andhra Pradesh Government schemes into MongoDB.`);
    } else {
      console.log(`ℹ️ Schemes collection already contains ${schemeCount} records.`);
    }

    const teamCount = await GovernmentTeam.countDocuments();
    if (teamCount === 0) {
      console.log('🌱 Initializing Government response teams...');
      await GovernmentTeam.insertMany(AP_TEAMS_DATA);
      console.log(`✅ Successfully seeded ${AP_TEAMS_DATA.length} Government teams into MongoDB.`);
    }
  } catch (error) {
    console.error('❌ Data initialization error:', error.message);
  }
};

module.exports = initData;
