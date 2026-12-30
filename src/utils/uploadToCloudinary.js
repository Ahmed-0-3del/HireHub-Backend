
import cloudinary from "./cloudinary.js";

export const uploadToCloudinary = (fileBuffer, userId)=>{
     return new Promise((resolve,reject)=>{
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: 'hirehub/resumes',
                resource_type: 'raw',
                public_id: `${userId}-${Date.now()}.pdf`
            },
            (error, result) => {

                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        uploadStream.end(fileBuffer)
     })
}


export const deleteFromCloudinary = (publicId) => {
    return cloudinary.uploader.destroy(publicId, {
        resource_type: 'raw'
    });
};

