
import { UserModel } from "../../../DB/models/users.model.js";
import { handleError } from "../../middlewares/handleError.js";
import { AppError } from "../../utils/AppError.js";
import bcrypt  from 'bcrypt'
import { changePasswordValidatin } from "./users.validation.js";

export const getMyData = handleError(
    async(req,res,next)=>{

        const user = req.user ;

        res.status(200).json({
            status: 'Success',
            user:{
                id:user.id,
                name:user.name,
                email:user.email,
                role:user.role,
                isActive: user.isActive,
                isVerified: user.isVerified,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            }

        })
    }
)


export const updateMe = handleError(
    async(req,res,next) =>{

        const { name , email } = req.body 
        const user = req.user 

    // Check if email already exists
    if(email){

        let existingUser = await UserModel.findOne({
            where: { email } 
        })

        if(existingUser && existingUser.id !== user.id ){
            return next(new AppError('Email already exists', 409))
        }
    }


    // Update user data
    await user.update({
        name: name || user.name,
        email: email || user.email
    })


    res.status(200).json({
         status: 'Success',
            message: 'Account updated successfully',
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
    })

    }
)


export const changePassword = handleError(
    async(req,res,next)=>{

        const { currentPassword , newPassword } = req.body 

        const user = req.user 

        // Check current password
        const isPasswordValid = await bcrypt.compare(currentPassword,user.password)
        if(!isPasswordValid){
            return next(new AppError('Current password is incorrect', 401))
        }

     // Hash new password
       const hashedPassword = await bcrypt.hash(newPassword,10)

    // Update password
      await user.update({
        password : hashedPassword,
        changePasswordAt : new Date()
      })

      res.status(200).json({
        status: 'Success',
        message: 'Password changed successfully. Please login again.'
      })

    }  
)


export const deactivateAccount = handleError(
    async(req,res,next)=>{

        const user = req.user

        await user.update({
            isActive:false
        })

        res.status(200).json({
            status: 'Success',
            message: 'Account deactivated successfully'
        })
    }
)
