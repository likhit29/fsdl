const mongoose = require('mongoose');
const User = require('./models/User');
const Feedback = require('./models/Feedback');
const dotenv = require('dotenv');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to DB for seeding...');

    // Clear existing data
    await User.deleteMany();
    await Feedback.deleteMany();

    // Create Faculty
    const faculty1 = await User.create({
      name: 'Dr. Sarah Wilson',
      email: 'sarah@uni.edu',
      password: 'password123',
      role: 'faculty',
      department: 'Computer Science'
    });

    const faculty2 = await User.create({
      name: 'Prof. Mark Johnson',
      email: 'mark@uni.edu',
      password: 'password123',
      role: 'faculty',
      department: 'Information Technology'
    });

    // Create Admin
    await User.create({
      name: 'System Admin',
      email: 'admin@uni.edu',
      password: 'adminpassword',
      role: 'admin',
      department: 'Administration'
    });

    // Create Students
    const student1 = await User.create({
      name: 'Alex Rivera',
      email: 'alex@uni.edu',
      password: 'password123',
      role: 'student',
      department: 'Computer Science'
    });

    // Create some initial feedback
    await Feedback.create({
      student: student1._id,
      faculty: faculty1._id,
      course: 'Advanced Database Systems',
      semester: 'Fall 2025',
      ratings: {
        teachingQuality: 5,
        courseContent: 4,
        communication: 5,
        punctuality: 5,
        overallSatisfaction: 5
      },
      comments: 'Excellent teaching style! The lectures are very practical and engaging.',
      status: 'pending'
    });

    console.log('✅ Seed data created successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedData();
