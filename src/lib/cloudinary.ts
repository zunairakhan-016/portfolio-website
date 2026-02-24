import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface UploadResult {
    public_id: string;
    secure_url: string;
    resource_type: string;
}

export async function uploadToCloudinary(
    buffer: Buffer,
    folder: string,
    resourceType: 'image' | 'raw' | 'video' = 'image'
): Promise<UploadResult> {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            { folder, resource_type: resourceType },
            (error, result) => {
                if (error) return reject(error);
                resolve({
                    public_id: result!.public_id,
                    secure_url: result!.secure_url,
                    resource_type: result!.resource_type,
                });
            }
        );
        uploadStream.end(buffer);
    });
}

export async function deleteFromCloudinary(
    publicId: string,
    resourceType: 'image' | 'raw' | 'video' = 'image'
): Promise<void> {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
}

export default cloudinary;
