import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import connectDB from '../config/db.js';

dotenv.config();

const seedUsers = async () => {
  try {
    await connectDB();

    // Clear existing users (optional but clean)
    await User.deleteMany();

    const users = [
      {
        username: 'admin',
        password: 'admin123',
        name: 'System Admin',
        role: 'admin',
      },
      {
        username: 'lndc',
        password: 'lndc123',
        name: 'L&DC Officer',
        role: 'lndc',
      },
      {
        username: 'security',
        password: 'security123',
        name: 'Security Officer',
        role: 'security',
      },
      {
        username: 'cisf',
        password: 'cisf123',
        name: 'CISF Officer',
        role: 'cisf',
      },
    ];

    for (const user of users) {
      await User.create(user); // triggers pre-save hook
    }

    console.log('Users seeded successfully');
    process.exit();
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedUsers();
