import mongoose, { Document, Schema, Model } from 'mongoose';

export interface IProject extends Document {
    title: string;
    description: string;
    image: {
        url: string;
        public_id: string;
    };
    tags: string[];
    liveUrl?: string;
    githubUrl?: string;
    category: string;
    featured: boolean;
    order: number;
}

const ProjectSchema = new Schema<IProject>(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true },
        image: {
            url: { type: String, required: true },
            public_id: { type: String, required: true },
        },
        tags: [{ type: String }],
        liveUrl: { type: String },
        githubUrl: { type: String },
        category: { type: String, required: true },
        featured: { type: Boolean, default: false },
        order: { type: Number, default: 0 },
    },
    { timestamps: true }
);

const Project: Model<IProject> = mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
export default Project;
