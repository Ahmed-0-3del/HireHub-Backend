
import * as zod from 'zod'

export const updateMeValidatin = {
    body: zod.object({
         name : zod.string()
                .min(3,"Name must be at least 3 characters")
                .max(100, "Name cannot exceed 100 characters")
                .optional() ,
        
         email : zod.string()
                .trim()
                .toLowerCase()
                .email("Please provide a valid email")
                .max(150,"Email cannot exceed 150 characters")
                .optional() ,
    }).strict().refine(
        (data)=> Object.keys(data).length > 0 , {
            message: 'At least one field is required'
        }
    )
}


export const changePasswordValidatin = {
    body: zod.object({

        currentPassword: zod.string(),

        newPassword: zod.string()
            .min(8)
            .max(128)

    }).strict()
};

