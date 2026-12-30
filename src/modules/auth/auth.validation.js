

import * as zod from 'zod'

export const registerValidation = {
    body : zod.object({
        name : zod.string()
        .min(3,"Name must be at least 3 characters")
        .max(100, "Name cannot exceed 100 characters") ,

        email : zod.string()
        .trim()
        .toLowerCase()
        .email("Please provide a valid email")
        .max(150,"Email cannot exceed 150 characters") ,

        password : zod.string()
        .min(8, 'Password must be at least 8 characters')
        .max(128, 'Password cannot exceed 128 characters')
    }).strict()
}


export const loginValidation = {
    body : zod.object({

        email : zod.string()
        .trim()
        .toLowerCase()
        .email("Please provide a valid email")
        .max(150,"Email cannot exceed 150 characters") ,

        password : zod.string()
        .min(8, 'Password must be at least 8 characters')
        .max(128, 'Password cannot exceed 128 characters')
    }).strict()
}

export const verifyEmailSchema = {
  body: zod.object({
    email: zod.string()
        .toLowerCase()
        .email(),

    code: zod.string()
        .regex(/^\d{6}$/, 'Verification code must be 6 digits')

  }).strict()
   
}


export const resendVerificationCodeSchema = {
  body: zod.object({
    email: zod.string()
        .toLowerCase()
        .email(),

  }).strict()
   
}


export const forgotPasswordSchema = {
    body: zod.object({
        email: zod.string()
            .trim()
            .toLowerCase()
            .email()
            .max(150)
    }).strict()
};

export const resetPasswordSchema = {
    body: zod.object({
        email: zod.string()
            .trim()
            .toLowerCase()
            .email()
            .max(150),

        code: zod.string()
            .regex(/^\d{6}$/, 'Code must be 6 digits'),

        newPassword: zod.string()
            .min(8, 'Password must be at least 8 characters')
            .max(128, 'Password is too long')
    }).strict()
};

