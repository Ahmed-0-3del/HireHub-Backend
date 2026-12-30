
import * as z from 'zod'


export const createProfileValidation = {
    body : z.object({
         headline: z.string().trim().min(3).max(150).optional(),
         bio: z.string().trim().max(2000).optional(),
         phone: z.string().trim().max(20).optional(),
         location: z.string().trim().max(150).optional(),
         resumeUrl: z.string().trim().url().max(500).optional(),
         linkedinUrl: z.string().trim().url().max(500).optional(),
         portfolioUrl: z.string().trim().url().max(500).optional(),
         skills: z.array(z.string().trim().min(1, "Skill cannot be empty")),
    }).strict().refine(
        (data)=> Object.keys(data).length > 0 ,
        { message : "At least one profile field is required" }
    )
}



export const updateProfileValidation = {
    body: z.object({

        headline: z.string().trim().min(3).max(150).optional(),

        bio: z.string().trim().max(2000).optional(),

        phone: z.string().trim().max(20).optional(),

        location: z.string().trim().max(150).optional(),

        resumeUrl: z.string().trim().url().max(500).optional(),

        linkedinUrl: z.string().trim().url().max(500).optional(),

        portfolioUrl: z.string().trim().url().max(500).optional(),

        skills: z.array(z.string().trim().min(1, "Skill cannot be empty")).optional(),

    }).strict().refine(
        (data) => Object.keys(data).length > 0,
        {
            message: 'At least one profile field is required'
        }
    )
};


export const getProfileByIdValidation = {
    params: z.object({
        id: z.string().uuid()
    }).strict()
};



