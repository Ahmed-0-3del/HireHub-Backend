
import { handleError } from "../../../middlewares/handleError.js";
import { AppError} from "../../../utils/AppError.js";
import { UserModel } from "../../../../DB/models/users.model.js";
import { sendEmail } from "../../../utils/email.js";
import bcrypt from 'bcrypt'
import crypto from 'crypto'


export const forgotPassword = handleError(
    async(req,res,next)=>{

        const {email} = req.body;

        const user = await UserModel.findOne({
            where : { email}
        })

        if(!user || !user.isActive || !user.isVerified ){
            return res.status(200).json({
                    status: 'Success',
                    message: 'If the account exists, a reset code has been sent.'
            });
        }

        const resetCode = crypto.randomInt(100000, 1000000).toString();
        const resetCodeHash = await bcrypt.hash(resetCode,10)

        const resetCodeExpiresAt = new Date( Date.now() + 10 * 60 * 1000 );


        await user.update({
            resetPasswordCodeHash: resetCodeHash,
            resetPasswordCodeExpiresAt: resetCodeExpiresAt
        });


        await sendEmail(
                email,
                'HireHub - Password Reset',
                `
                    <h2>Password Reset</h2>
                    <p>Your password reset code is:</p>
                    <h1>${resetCode}</h1>
                    <p>This code expires in 10 minutes.</p>
                `
        );


        res.status(200).json({
                status: 'Success',
                message: 'If the account exists, a reset code has been sent.'
        });



    }
)


export const restPassword = handleError(
    
    async(req,res,next)=>{
      
        const { email , code , newPassword } = req.body

        let user = await UserModel.findOne({
            where : { email }
        })

       

        if (!user || !user.isActive || !user.isVerified) {
           return next( new AppError('Invalid or expired reset code', 400));
        }

        if (
             !user.resetPasswordCodeHash ||
             !user.resetPasswordCodeExpiresAt ||
              Date.now() > user.resetPasswordCodeExpiresAt.getTime()
            ) {
                 return next( new AppError('Invalid or expired reset code', 400));
               }


        let isCodeValid = await bcrypt.compare(
            String(code) , user.resetPasswordCodeHash
        )


        if(!isCodeValid){
            return  next(new AppError('Invalid or expired reset code', 400))
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

       await  user.update({
            password: hashedPassword,
            changePasswordAt: new Date(),
            resetPasswordCodeHash: null,
            resetPasswordCodeExpiresAt: null
        })


     res.status(200).json({
            status: 'Success',
            message: 'Password reset successfully. Please login again.'
     });



    }
)

