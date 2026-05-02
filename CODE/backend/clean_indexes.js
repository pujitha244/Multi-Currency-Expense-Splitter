import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config({ path: './backend/.env' });

const cleanIndexes = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/multicurrency');
    console.log('Connected to MongoDB');
    
    try {
      await mongoose.connection.collection('invites').dropIndexes();
      console.log('Dropped all indexes for "invites" collection');
    } catch (e) {
      console.log('No indexes to drop or collection does not exist');
    }

    await mongoose.disconnect();
    console.log('Disconnected');
  } catch (err) {
    console.error('Error:', err);
  }
};

cleanIndexes();
