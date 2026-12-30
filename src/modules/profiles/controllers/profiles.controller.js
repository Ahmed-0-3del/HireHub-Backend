import { ProfileModel } from '../../../../DB/models/profile.model.js'
import { UserModel } from '../../../../DB/models/users.model.js'
import { handleError }from '../../../middlewares/handleError.js'
import { AppError } from '../../../utils/AppError.js'
import { deleteFromCloudinary, uploadToCloudinary } from '../../../utils/uploadToCloudinary.js'


export const createProfile = handleError(
    async(req,res,next)=>{
        
        const data = req.body

        //get user
        let user = req.user

        // check existingProfile
        let existingProfile = await ProfileModel.findOne({
            where : { userId : user.id}
        })

        if(existingProfile){
            return next(new AppError('You already have a profile', 409))
        }

        const newProfile = await ProfileModel.create({
            userId:user.id,
            ...data
        })

        return res.status(201).json({
            status: 'Success',
            message: 'Profile created successfully',
            profile: newProfile
        })



    }
)



export const getMyProfile = handleError(
    async(req,res,next)=>{

        const user = req.user

        const profile = await ProfileModel.findOne({
            where : { userId : user.id},
            include : [
                {
                    model:UserModel,
                    as: "user",
                    attributes:[ "id", "name", "email", "role"]
                }
            ]
        })

        if(!profile){
            return next(new AppError('Profile not found', 404))
        }

        res.status(200).json({
            status: 'Success',
            profile
        })
    }
)


export const updateMyProfile = handleError(
    async(req,res,next)=>{
        const data = req.body

        // get user
        let user = req.user

        const profile = await ProfileModel.findOne({
            where : { userId : user.id }
        })

        if(!profile){
            return next(new AppError('Profile not found', 404))
        }

        await profile.update( data )

        return res.status(200).json({
            status: 'Success',
            message: 'Profile updated successfully',
            profile
        })
    }
)


export const getProfileById = handleError(
    async(req,res,next)=>{
        const {id} = req.params

        const profile = await ProfileModel.findByPk( id ,{
            include: [
                {
                    model : UserModel ,
                    as : "user" ,
                    attributes : ["id","name","role"]
                }
            ]
        })

        if(!profile){
            return next(new AppError('Profile not found', 404))
        }

        res.status(200).json({
            status: 'Success',
            profile
        })
    }
)

export const uploadMyResume = handleError(
    async(req,res,next)=>{
        
        const user = req.user

        // Check if file exists
        if (!req.file) {
            return next(
                new AppError('Please upload a resume', 400)
            );
        }

        // Get user profile
        const profile = await ProfileModel.findOne({
            where: { userId: user.id }
        });

        if (!profile) {
            return next(
                new AppError('Profile not found', 404)
            );
        }

        // Keep old file ID
        const oldResumePublicId = profile.resumePublicId;



        // Upload new resume
        const result = await uploadToCloudinary(
            req.file.buffer,
            user.id
        );

        // Save resume information
        await profile.update({
            resumeUrl: result.secure_url,
            resumePublicId: result.public_id
        });


        // Delete old resume
        if (oldResumePublicId) {
            try {
                await deleteFromCloudinary(oldResumePublicId);
            } catch (error) {
                console.error('Failed to delete old resume:', error);
            }
        }


        res.status(200).json({
            status: 'Success',
            message: 'Resume uploaded successfully',
            resumeUrl: profile.resumeUrl
        });
    }
)