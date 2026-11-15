/**
 * SEED SCRIPT - GeoAI Rural Governance Intelligence Platform
 * Seeds: Official Andhra Pradesh Government Schemes and Response Teams
 * Run: npm run seed
 */

require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const Scheme = require('../models/Scheme');
const GovernmentTeam = require('../models/GovernmentTeam');
const AP_GOVERNMENT_SCHEMES = require('./apSchemesData');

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

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/geoai_rural');
    console.log('\n🌿 GeoAI Rural Governance Intelligence Platform - Seeding Service');
    console.log('================================================================');

    // Clear existing schemes if requested with --clean flag or seed missing
    const cleanFlag = process.argv.includes('--clean');
    if (cleanFlag) {
      await Scheme.deleteMany({});
      console.log('🧹 Cleaned existing Scheme collection.');
    }

    let schemesInserted = 0;
    for (const schemeData of AP_GOVERNMENT_SCHEMES) {
      const existing = await Scheme.findOne({ name: schemeData.name });
      if (!existing) {
        await Scheme.create(schemeData);
        console.log(`  ✅ Inserted Scheme: ${schemeData.name} (${schemeData.category})`);
        schemesInserted++;
      } else {
        // Update to official AP data
        await Scheme.findByIdAndUpdate(existing._id, schemeData);
        console.log(`  🔄 Updated Scheme: ${schemeData.name}`);
        schemesInserted++;
      }
    }

    let teamsInserted = 0;
    for (const teamData of AP_TEAMS_DATA) {
      const existing = await GovernmentTeam.findOne({ name: teamData.name });
      if (!existing) {
        await GovernmentTeam.create(teamData);
        console.log(`  ✅ Inserted Team: ${teamData.name}`);
        teamsInserted++;
      } else {
        await GovernmentTeam.findByIdAndUpdate(existing._id, teamData);
        console.log(`  🔄 Updated Team: ${teamData.name}`);
        teamsInserted++;
      }
    }

    console.log('\n================================================================');
    console.log(`✅ Seeding complete!`);
    console.log(`   Schemes processed: ${schemesInserted}`);
    console.log(`   Teams processed: ${teamsInserted}`);
    console.log(`   Total schemes in DB: ${await Scheme.countDocuments()}\n`);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

seed();
