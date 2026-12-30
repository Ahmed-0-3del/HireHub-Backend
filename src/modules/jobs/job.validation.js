
import { z } from 'zod';

export const createJobValidation = {
    body : z.object({
        
        companyId : z.string().uuid(),
        categoryId : z.string().uuid(),
        title : z.string().trim().min(3).max(150),
        description : z.string().trim().min(10),
        requirements : z.string().trim().optional(),
        responsibilities : z.string().trim().optional(),
        location : z.string().trim().max(150).optional() ,
        employmentType : z.enum(["FULL_TIME","PART_TIME","CONTRACT","INTERNSHIP","FREELANCE"]),
        workplaceType : z.enum([ "ONSITE","REMOTE","HYBRID"]) ,
        experienceLevel : z.enum(["ENTRY_LEVEL","JUNIOR","MID_LEVEL","SENIOR","LEAD"]) , 
        minSalary : z.coerce.number().min(0).optional(),
        maxSalary : z.coerce.number().min(0).optional() ,
        salaryCurrency : z.string().trim().length(3).toUpperCase().default('EGP') ,
        vacancies : z.coerce.number().int().min(1).default(1) ,
        applicationDeadline : z.coerce.date().optional() , 
        status : z.enum(["DRAFT","PUBLISHED","CLOSED","CANCELLED"]).default('DRAFT'),
        skills: z.array(z.string().trim().min(1, "Skill cannot be empty")).default([]),
        
    }).strict()
}


export const getAllJobsValidation = {
    query : z.object({
        page : z.coerce.number().int().min(1).default(1) ,
        limit : z.coerce.number().int(1).min(1).max(100).default(10) ,
        search : z.string().trim().optional() ,
        categoryId : z.string().uuid().optional(),
        employmentType : z.enum(["FULL_TIME","PART_TIME","CONTRACT","INTERNSHIP","FREELANCE"]).optional(),
        workplaceType : z.enum([ "ONSITE","REMOTE","HYBRID"]).optional() ,
        experienceLevel : z.enum(["ENTRY_LEVEL","JUNIOR","MID_LEVEL","SENIOR","LEAD"]).optional() ,
    })

}


export const getJobByIdValidation = {
    params: z.object({
        jobId: z.string().uuid()
    })
};

export const updateJobValidation = {
    params : z.object({
        jobId : z.string().uuid()
    }),

    body : z.object({

        categoryId : z.string().uuid().optional(),
        title : z.string().trim().min(3).max(150).optional(),
        description : z.string().trim().min(10).optional(),
        requirements : z.string().trim().optional(),
        responsibilities : z.string().trim().optional(),
        location : z.string().trim().max(150).optional() ,
        employmentType : z.enum(["FULL_TIME","PART_TIME","CONTRACT","INTERNSHIP","FREELANCE"]).optional(),
        workplaceType : z.enum([ "ONSITE","REMOTE","HYBRID"]).optional(),
        experienceLevel : z.enum(["ENTRY_LEVEL","JUNIOR","MID_LEVEL","SENIOR","LEAD"]).optional(), 
        minSalary : z.coerce.number().min(0).optional(),
        maxSalary : z.coerce.number().min(0).optional() ,
        salaryCurrency : z.string().trim().length(3).toUpperCase().default('EGP').optional() ,
        vacancies : z.coerce.number().int().min(1).default(1).optional() ,
        applicationDeadline : z.coerce.date().optional() , 
        status : z.enum(["DRAFT","PUBLISHED","CLOSED","CANCELLED"]).default('DRAFT').optional(),
        skills: z.array(z.string().trim().min(1, "Skill cannot be empty")).optional(),
       
    }).strict().refine(
        (data)=> Object.keys(data).length > 0 ,
        { message: 'At least one company field is required' }
    )
}

export const deleteJobValidation = {
    params : z.object({
        id:z.string().uuid()
    })
}


export const closeJobValidation = {
    params : z.object({
        id : z.string().uuid()
    })
}


export const publishJobValidation = {
    params : z.object({
        id : z.string().uuid()
    })
}