import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Project from '@/models/Project';
import { uploadToCloudinary, deleteFromCloudinary } from '@/lib/cloudinary';
import { getAdminUser } from '@/lib/auth';

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const admin = await getAdminUser();
        if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { id } = await params;
        const formData = await req.formData();
        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const category = formData.get('category') as string;
        const tagsStr = formData.get('tags') as string;
        const liveUrl = formData.get('liveUrl') as string;
        const githubUrl = formData.get('githubUrl') as string;
        const featured = formData.get('featured') === 'true';
        const imageFile = formData.get('image') as File | null;

        await connectDB();
        const project = await Project.findById(id);
        if (!project) return NextResponse.json({ error: 'Project not found' }, { status: 404 });

        const updateData: any = {
            title,
            description,
            category,
            tags: tagsStr ? tagsStr.split(',').map(tag => tag.trim()) : [],
            liveUrl,
            githubUrl,
            featured,
        };

        if (imageFile) {
            // Delete old image
            await deleteFromCloudinary(project.image.public_id);

            // Upload new image
            const buffer = Buffer.from(await imageFile.arrayBuffer());
            const uploadResult = await uploadToCloudinary(buffer, 'portfolio/projects');

            updateData.image = {
                url: uploadResult.secure_url,
                public_id: uploadResult.public_id,
            };
        }

        const updatedProject = await Project.findByIdAndUpdate(id, updateData, { new: true });
        return NextResponse.json(updatedProject);
    } catch (error) {
        console.error('Update project error:', error);
        return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const admin = await getAdminUser();
        if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { id } = await params;
        await connectDB();
        const project = await Project.findById(id);
        if (!project) return NextResponse.json({ error: 'Project not found' }, { status: 404 });

        // Delete image from Cloudinary
        await deleteFromCloudinary(project.image.public_id);

        // Delete from DB
        await Project.findByIdAndDelete(id);

        return NextResponse.json({ message: 'Project deleted successfully' });
    } catch (error) {
        console.error('Delete project error:', error);
        return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
    }
}
