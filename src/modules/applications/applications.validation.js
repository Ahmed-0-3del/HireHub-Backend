
import { z } from 'zod';

export const applyJobValidation = {
    params : z.object({
        jobId : z.string().uuid()
    }) ,

    body : z.object({
        resumeUrl : z.string().url().optional(),
        coverLetter : z.string().trim().optional()
    }).strict()
}


export const getAllMyApplicationsValidation = {
    query : z.object({
        page : z.coerce.number().int().min(1).default(1) ,
        limit : z.coerce.number().int().min(1).max(100).default(10) ,
        search : z.string().trim().optional() ,
    })

}


export const getApplicationByIdValidation = {
    params: z.object({
        applicationId : z.string().uuid()
    })
};



export const getJobsApplicationsValidation = {
    params : z.object({
        jobId : z.string().uuid(),
    }),

    query : z.object({
        page:z.coerce.number().int().min(1).default(1),
        limit : z.coerce.number().int().min(1).max(100).default(10)
    })
}


export const updateApplicationStatusValidation = {
    params : z.object({
        applicationId : z.string().uuid()
    }),

    body : z.object({
        status : z.enum([ "REVIEWING","SHORTLISTED","INTERVIEW","ACCEPTED","REJECTED"])
    }).strict()
}