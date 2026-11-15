const mongoose = require('mongoose');

const connectDB = async () => {
  // Return existing connection in serverless warm containers
  if (mongoose.connection.readyState >= 1) {
    return mongoose.connection;
  }

  const uri = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/geoai_rural';
  const isServerless = !!process.env.VERCEL;
  let retries = isServerless ? 2 : 5;
  const retryDelay = isServerless ? 1000 : 5000;

  while (retries > 0) {
    try {
      const conn = await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log(`✅ MongoDB connected: ${conn.connection.host}`);
      return conn;
    } catch (error) {
      retries -= 1;
      console.error(`❌ MongoDB connection failed: ${error.message}`);
      if (retries === 0) {
        if (isServerless) {
          throw new Error(`MongoDB connection failed: ${error.message}`);
        } else {
          console.error('MongoDB connection failed after retries. Exiting.');
          process.exit(1);
        }
      }
      console.log(`Retrying in ${retryDelay / 1000}s... (${retries} retries left)`);
      await new Promise((res) => setTimeout(res, retryDelay));
    }
  }
};

module.exports = connectDB;
