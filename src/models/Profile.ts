import mongoose, { Document, Schema, Model } from 'mongoose';

export interface IProfile extends Document {
    name: string;
    title: string; // e.g., Full Stack Developer
    bio: string;
    profileImage: {
        url: string;
        public_id: string;
    };
    cvFile: {
        url: string;
        public_id: string;
    };
    email: string;
    phone?: string;
    address?: string;
    socials: {
        github?: string;
        linkedin?: string;
        twitter?: string;
        instagram?: string;
    };
    skills: {
        name: string;
        level: number; // 1-100
        category: string; // e.g., Frontend, Backend, Tools
    }[];
}

const ProfileSchema = new Schema<IProfile>(
    {
        name: { type: String, required: true },
        title: { type: String, required: true },
        bio: { type: String, required: true },
        profileImage: {
            url: { type: String },
            public_id: { type: String },
        },
        cvFile: {
            url: { type: String },
            public_id: { type: String },
        },
        email: { type: String, required: true },
        phone: { type: String },
        address: { type: String },
        socials: {
            github: { type: String },
            linkedin: { type: String },
            twitter: { type: String },
            instagram: { type: String },
        },
        skills: [
            {
                name: { type: String, required: true },
                level: { type: Number, default: 80 },
                category: { type: String, required: true },
            },
        ],
    },
    { timestamps: true }
);

const Profile: Model<IProfile> = mongoose.models.Profile || mongoose.model<IProfile>('Profile', ProfileSchema);
export default Profile;
