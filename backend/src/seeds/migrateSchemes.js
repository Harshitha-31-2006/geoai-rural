const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Scheme = require('../models/Scheme');
const verifiedSchemes = require('./verifiedSchemesData');

async function migrate() {
  const backupFile = path.join(__dirname, 'schemes_backup_18_records.json');
  if (!fs.existsSync(backupFile)) {
    throw new Error('Safety check failed: backup file schemes_backup_18_records.json does not exist!');
  }

  console.log('✅ Safety verification: Backup file confirmed on disk.');
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/geoai_rural');
  console.log('✅ Connected to MongoDB.');

  const beforeCount = await Scheme.countDocuments();
  console.log(`Current scheme count before migration: ${beforeCount}`);

  // Safely update schemes collection
  await Scheme.deleteMany({});
  console.log('Cleaned existing schemes collection.');

  const inserted = await Scheme.insertMany(verifiedSchemes);
  console.log(`✅ Successfully inserted ${inserted.length} verified schemes into MongoDB.`);

  const afterCount = await Scheme.countDocuments();
  const centralCount = await Scheme.countDocuments({ schemeType: 'Central' });
  const stateCount = await Scheme.countDocuments({ schemeType: 'State' });

  console.log(`\nMigration Verification Summary:`);
  console.log(`- Total Schemes in DB: ${afterCount}`);
  console.log(`- Central Schemes: ${centralCount}`);
  console.log(`- Andhra Pradesh State Schemes: ${stateCount}`);

  await mongoose.disconnect();
  console.log('✅ MongoDB connection closed. Migration completed successfully.');
}

migrate().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
