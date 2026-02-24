import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Project from '@/models/Project';
import { uploadToCloudinary, deleteFromCloudinary } from '@/lib/cloudinary';
import { getAdminUser } from '@/lib/auth';

export async function GET() {
    try {
        await connectDB();
        const projects = await Project.find().sort({ order: 1, createdAt: -1 });
        return NextResponse.json(projects);
    } catch (error) {
        console.error('Fetch projects error:', error);
        return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const admin = await getAdminUser();
        if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const formData = await req.formData();
        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const category = formData.get('category') as string;
        const tagsStr = formData.get('tags') as string;
        const liveUrl = formData.get('liveUrl') as string;
        const githubUrl = formData.get('githubUrl') as string;
        const featured = formData.get('featured') === 'true';
        const imageFile = formData.get('image') as File;

        if (!imageFile) {
            return NextResponse.json({ error: 'Image is required' }, { status: 400 });
        }

        const buffer = Buffer.from(await imageFile.arrayBuffer());
        const uploadResult = await uploadToCloudinary(buffer, 'portfolio/projects');

        await connectDB();
        const project = await Project.create({
            title,
            description,
            category,
            tags: tagsStr ? tagsStr.split(',').map(tag => tag.trim()) : [],
            liveUrl,
            githubUrl,
            featured,
            image: {
                url: uploadResult.secure_url,
                public_id: uploadResult.public_id,
            },
        });

        return NextResponse.json(project, { status: 201 });
    } catch (error) {
        console.error('Create project error:', error);
        return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
    }
}
