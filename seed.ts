import dotenv from 'dotenv';
import path from 'path';

// Explicitly load .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

import mongoose from 'mongoose';
import Admin from './src/models/Admin';
import connectDB from './src/lib/mongodb';

async function seed() {
    try {
        console.log('Connecting to database...');
        await connectDB();

        const adminEmail = process.env.ADMIN_EMAIL || 'admin@portfolio.com';
        const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';
        const adminName = process.env.ADMIN_NAME || 'Portfolio Admin';

        const existingAdmin = await Admin.findOne({ email: adminEmail });

        if (existingAdmin) {
            console.log('Admin already exists. Updating password...');
            existingAdmin.password = adminPassword;
            existingAdmin.name = adminName;
            await existingAdmin.save();
            console.log('Admin updated successfully.');
        } else {
            console.log('Creating new admin...');
            const newAdmin = new Admin({
                name: adminName,
                email: adminEmail,
                password: adminPassword,
            });
            await newAdmin.save();
            console.log('Admin created successfully.');
        }

        console.log('Seeding completed.');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seed();
