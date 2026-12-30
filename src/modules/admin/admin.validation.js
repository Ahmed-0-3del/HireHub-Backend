import { z } from "zod";



export const getAllUsersValidation = {
    query: z.object({

        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(100).default(10),
        search: z.string().trim().min(1).optional(),
        role: z.enum(["JOB_SEEKER","RECRUITER","ADMIN"]).optional(),
        isActive: z.enum(["true","false"]).optional(),
    }).strict()
};



export const getUserByIdValidation = {
    params: z.object({
        userId: z.string().uuid("Invalid user ID")
    }).strict()
};



export const updateUserStatusValidation = {
    params: z.object({
        userId: z.string().uuid()
    }).strict(),

    body: z.object({
        isActive: z.boolean()
    }).strict()
};


export const getAllCompaniesValidation = {
    query: z.object({

        page: z.coerce.number().int().min(1).default(1),

        limit: z.coerce.number().int().min(1).max(100).default(10),

        search: z.string().trim().min(1).optional(),

        isVerified: z.enum(["true","false"]).optional(),

    }).strict()
};


export const getCompanyByIdValidation = {
    params: z.object({
        companyId: z.string().uuid("Invalid company ID")
    }).strict()
};


export const updateCompanyVerificationValidation = {
    params: z.object({
        companyId: z.string().uuid("Invalid company ID")
    }).strict(),

    body: z.object({
        isVerified: z.boolean()
    }).strict()
};



export const getAllJobsValidation = {
    query: z.object({

        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(100).default(10),
        search: z.string().trim().min(1).optional(),
        status: z.enum(["DRAFT","PUBLISHED","CLOSED","CANCELLED"]).optional(),
        employmentType: z.enum(["FULL_TIME","PART_TIME","CONTRACT","INTERNSHIP","FREELANCE"]).optional(),
        workplaceType: z.enum(["ONSITE","REMOTE","HYBRID"]).optional(),
        companyId: z.string().uuid().optional()

    }).strict()
};



export const getJobByIdValidation = {
    params: z.object({
        jobId: z.string().uuid("Invalid job ID")
    }).strict()
};



export const cancelJobValidation = {
    params: z.object({
        jobId: z.string().uuid("Invalid job ID")
    }).strict()
};



