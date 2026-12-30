
import { z } from 'zod';

export const saveJobValidation = {
    params : z.object({
        jobId : z.string().uuid()
    }) ,
}


export const getMySavedJobsValidation = {
    query : z.object({
        page : z.coerce.number().int().min(1).default(1) ,
        limit : z.coerce.number().int().min(1).max(100).default(10) ,
    })

}

export const removeSavedJobValidation = {
    params: z.object({
        jobId: z.string().uuid()
    })
};

