const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Scheme = require('../models/Scheme');

/**
 * Rollback script to restore the original 18 scheme records from backup.
 */
async function rollback() {
  const backupFile = path.join(__dirname, 'schemes_backup_18_records.json');
  if (!fs.existsSync(backupFile)) {
    console.error('❌ Backup file not found at:', backupFile);
    process.exit(1);
  }

  const rawData = fs.readFileSync(backupFile, 'utf8');
  const backupSchemes = JSON.parse(rawData);

  console.log(`Found ${backupSchemes.length} records in backup file.`);
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/geoai_rural');
  console.log('Connected to MongoDB.');

  await Scheme.deleteMany({});
  console.log('Cleared current schemes collection.');

  await Scheme.insertMany(backupSchemes);
  console.log(`✅ Successfully restored ${backupSchemes.length} original schemes from backup.`);

  const count = await Scheme.countDocuments();
  console.log(`Current scheme count in database: ${count}`);

  await mongoose.disconnect();
}

rollback().catch(console.error);
