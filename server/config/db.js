import mongoose from 'mongoose';

const connectDatabase = async () => {
  const { MONGO_URI } = process.env;

  if (!MONGO_URI) {
    throw new Error('MONGO_URI is not configured. Add it to server/.env.');
  }

  const connection = await mongoose.connect(MONGO_URI, {
    serverSelectionTimeoutMS: 10_000,
  });

  console.info(`MongoDB connected: ${connection.connection.host}`);
};

export default connectDatabase;
