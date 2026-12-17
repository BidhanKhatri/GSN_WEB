import mongoose from 'mongoose';

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri || mongoUri === 'your_mongodb_connection_string') {
    console.warn(
      'MongoDB warning: MONGO_URI is missing or still a placeholder in server/.env. Starting server without a database connection.'
    );
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
    return false;
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
    console.warn(
      'Continuing in development mode without MongoDB. Start mongod or set a valid MONGO_URI in server/.env to enable database persistence.'
    );
    return false;
  }
};

export default connectDB;
