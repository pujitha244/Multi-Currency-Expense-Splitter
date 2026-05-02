import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import connectDB from '../config/db.js';

dotenv.config();

const promoteAdmin = async () => {
  const email = process.argv[2];

  if (!email) {
    console.error('Please provide a user email as an argument.');
    process.exit(1);
  }

  try {
    await connectDB();

    const user = await User.findOne({ email });

    if (!user) {
      console.error('User not found.');
      process.exit(1);
    }

    user.role = 'admin';
    await user.save();

    console.log(`User ${email} has been promoted to admin successfully.`);
    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

promoteAdmin();
