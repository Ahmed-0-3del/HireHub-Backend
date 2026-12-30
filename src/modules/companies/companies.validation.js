
import { z } from 'zod';

export const createCompanyValidation = {
    body: z.object({

        name: z.string()
            .trim()
            .min(2)
            .max(150),

        description: z.string()
            .trim()
            .max(5000)
            .optional(),

        industry: z.string()
            .trim()
            .max(100)
            .optional(),

        website: z.string()
            .trim()
            .url()
            .max(255)
            .optional(),

        logoUrl: z.string()
            .trim()
            .url()
            .max(500)
            .optional(),

        location: z.string()
            .trim()
            .max(150)
            .optional(),

        companySize: z.enum([
            "1-10",
            "11-50",
            "51-200",
            "201-500",
            "501-1000",
            "1000+"
        ]).optional()

    }).strict()
};



export const getCompanyByIdValidation = {
    params: z.object({
        id: z.string().uuid()
    }).strict()
};



export const updateCompanyValidation = {
    params: z.object({
        id: z.string().uuid()
    }).strict(),

    body: z.object({

        name: z.string()
            .trim()
            .min(2)
            .max(150)
            .optional(),

        description: z.string()
            .trim()
            .max(5000)
            .optional(),

        industry: z.string()
            .trim()
            .max(100)
            .optional(),

        website: z.string()
            .trim()
            .url()
            .max(255)
            .optional(),

        logoUrl: z.string()
            .trim()
            .url()
            .max(500)
            .optional(),

        location: z.string()
            .trim()
            .max(150)
            .optional(),

        companySize: z.enum([
            "1-10",
            "11-50",
            "51-200",
            "201-500",
            "501-1000",
            "1000+"
        ]).optional()

    }).strict().refine(
        (data) => Object.keys(data).length > 0,
        { message: 'At least one company field is required' }
    )
};




export const addCompanyMemberValidation = {
    params: z.object({
        id: z.string().uuid()
    }).strict(),

    body: z.object({
        email: z.string().trim().toLowerCase().email(),

        memberRole: z.enum([
            'ADMIN',
            'RECRUITER'
        ])
    }).strict()
};


export const updateCompanyMemberRoleValidation = {
    params: z.object({
        id: z.string().uuid(),
        userId: z.string().uuid()
    }).strict(),

    body: z.object({
        memberRole: z.enum([
            'ADMIN',
            'RECRUITER'
        ])
    }).strict()
};



export const removeCompanyMemberValidation = {
    params: z.object({
        id: z.string().uuid(),
        userId: z.string().uuid()
    }).strict()
};



export const deleteCompanyValidation = {
    params: z.object({
        id: z.string().uuid()
    }).strict()
};


