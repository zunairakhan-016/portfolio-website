import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Profile from '@/models/Profile';
import { uploadToCloudinary } from '@/lib/cloudinary';
import { getAdminUser } from '@/lib/auth';

export async function GET() {
    try {
        await connectDB();
        const profile = await Profile.findOne();
        return NextResponse.json(profile || {});
    } catch (error) {
        console.error('Fetch profile error:', error);
        return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        console.log('Profile Update: Starting...');
        const admin = await getAdminUser();
        if (!admin) {
            console.log('Profile Update: Unauthorized');
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const formData = await req.formData();
        const name = formData.get('name') as string;
        const title = formData.get('title') as string;
        const bio = formData.get('bio') as string;
        const email = formData.get('email') as string;
        const phone = formData.get('phone') as string;
        const address = formData.get('address') as string;
        const github = formData.get('github') as string;
        const linkedin = formData.get('linkedin') as string;
        const twitter = formData.get('twitter') as string;
        const instagram = formData.get('instagram') as string;
        const skillsStr = formData.get('skills') as string;

        const profileImage = formData.get('profileImage') as File | null;
        const cvFile = formData.get('cvFile') as File | null;

        if (!name || !title || !bio || !email) {
            console.log('Profile Update: Missing required fields');
            return NextResponse.json({ error: 'Missing required fields (name, title, bio, email)' }, { status: 400 });
        }

        // Safe Skills Parsing
        let skillsArray = [];
        try {
            if (skillsStr) {
                const parsed = JSON.parse(skillsStr);
                if (Array.isArray(parsed)) {
                    // Filter out skills with missing required fields to avoid Schema validation errors
                    skillsArray = parsed.filter((s: any) =>
                        s.name && s.name.trim() !== '' &&
                        s.category && s.category.trim() !== ''
                    );
                }
            }
        } catch (e) {
            console.error('Profile Update: Skills JSON parse error', e);
            return NextResponse.json({ error: 'Invalid skills format' }, { status: 400 });
        }

        await connectDB();
        let profile = await Profile.findOne();

        const profileData: any = {
            name: name.trim(),
            title: title.trim(),
            bio: bio.trim(),
            email: email.trim(),
            phone: phone ? phone.trim() : '',
            address: address ? address.trim() : '',
            socials: {
                github: github ? github.trim() : '',
                linkedin: linkedin ? linkedin.trim() : '',
                twitter: twitter ? twitter.trim() : '',
                instagram: instagram ? instagram.trim() : ''
            },
            skills: skillsArray,
        };

        if (profileImage && profileImage.size > 0) {
            console.log('Profile Update: Uploading profile image...');
            const buffer = Buffer.from(await profileImage.arrayBuffer());
            const uploadResult = await uploadToCloudinary(buffer, 'portfolio/profile');
            profileData.profileImage = {
                url: uploadResult.secure_url,
                public_id: uploadResult.public_id,
            };
        }

        if (cvFile && cvFile.size > 0) {
            console.log('Profile Update: Uploading CV...');
            const buffer = Buffer.from(await cvFile.arrayBuffer());
            const uploadResult = await uploadToCloudinary(buffer, 'portfolio/cv', 'raw');
            profileData.cvFile = {
                url: uploadResult.secure_url,
                public_id: uploadResult.public_id,
            };
        }

        if (profile) {
            console.log('Profile Update: Updating existing profile...');
            profile = await Profile.findByIdAndUpdate(profile._id, profileData, {
                new: true,
                runValidators: true
            });
        } else {
            console.log('Profile Update: Creating new profile...');
            profile = await Profile.create(profileData);
        }

        console.log('Profile Update: Success!');
        return NextResponse.json(profile);
    } catch (error: any) {
        console.error('CRITICAL: Update profile error:', error);

        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((err: any) => err.message);
            return NextResponse.json({
                error: 'Validation Failed',
                details: messages
            }, { status: 400 });
        }

        return NextResponse.json({
            error: 'Internal Server Error',
            message: error.message,
            name: error.name,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        }, { status: 500 });
    }
}
