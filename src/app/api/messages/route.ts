import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Message from '@/models/Message';
import { getAdminUser } from '@/lib/auth';

export async function GET() {
    try {
        const admin = await getAdminUser();
        if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        await connectDB();
        const messages = await Message.find().sort({ createdAt: -1 });
        return NextResponse.json(messages);
    } catch (error) {
        console.error('Fetch messages error:', error);
        return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const { name, email, subject, message } = await req.json();

        if (!name || !email || !subject || !message) {
            return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
        }

        await connectDB();
        const newMessage = await Message.create({
            name,
            email,
            subject,
            message,
        });

        return NextResponse.json(newMessage, { status: 201 });
    } catch (error) {
        console.error('Send message error:', error);
        return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
    }
}
