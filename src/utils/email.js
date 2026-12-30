
import nodemailer from "nodemailer";
import 'dotenv/config'

export const emailTransporter = nodemailer.createTransport({
    host:process.env.EMAIL_HOST,
    port:Number(process.env.EMAIL_PORT),
    secure:true,
    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
    }
})


export const sendEmail = async(to,subject,html)=>{
    await emailTransporter.sendMail({
        from:process.env.EMAIL_USER,
        to,
        subject,
        html
    })
}