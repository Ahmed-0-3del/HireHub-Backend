import { UserModel } from "../../../../DB/models/users.model.js";
import { handleError } from "../../../middlewares/handleError.js";
import { AppError } from "../../../utils/AppError.js";
import { sendEmail } from "../../../utils/email.js";
import bcrypt from "bcrypt";
import "dotenv/config";
import crypto from "crypto";


export const verifyEmail = handleError(
    async(req,res,next)=>{
 
        const {email,code} = req.body

        const user = await UserModel.findOne({
            where:{email}
        })

        if(!user){
            return next(new AppError('Invalid verification request', 400))
        }

        if(user.isVerified){
            return next(new AppError('Email already verified', 400))
        }

        if(
            !user.verificationCodeHash || !user.verificationCodeExpiresAt ||
            new Date() > user.verificationCodeExpiresAt
        ){
            return next(new AppError('Verification code expired or invalid', 400));
        }


        const isCodeValid = await bcrypt.compare(
            String(code),user.verificationCodeHash
        )
        if(!isCodeValid){
            return next(new AppError('Invalid verification code', 400))
        }

        await user.update({
            isVerified:true,
            verificationCodeHash:null,
            verificationCodeExpiresAt:null
        })

        res.status(200).json({
            status: 'Success',
            message: 'Email verified successfully'
        })
    }
)



export const resendVerificationCode = handleError(
    async(req,res,next)=>{

        const {email} = req.body

        let user = await UserModel.findOne({
            where: {email}
        })

        if (!user) {
            return next(new AppError('Invalid request', 400));
        }

        if (user.isVerified) {
            return next(new AppError('Email already verified', 400));
        }

        const verificationCode = crypto.randomInt(100000, 1000000).toString();
        const verificationCodeHash = await bcrypt.hash(verificationCode, 10);
        const verificationCodeExpiresAt = new Date(
             Date.now() + 10 * 60 * 1000
        );


        await user.update({
              verificationCodeHash,
              verificationCodeExpiresAt
        });

        await sendEmail(
                email,
                'HireHub - New Verification Code',
                `
                    <h2>Email Verification</h2>
                    <p>Your new verification code is:</p>
                    <h1>${verificationCode}</h1>
                    <p>This code expires in 10 minutes.</p>
                `
         );

         res.status(200).json({
            status: 'Success',
            message: 'A new verification code has been sent'
         })
    }
)
