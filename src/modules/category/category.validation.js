
import { z } from 'zod';

export const createCategoryValidation = {
    body: z.object({

        name: z.string().trim().min(2).max(100),

        description: z.string().trim().max(2000).optional()

    }).strict()
};



export const getAllCategoriesValidation = {
    query : z.object({
        search : z.string().trim().optional() ,
        page : z.coerce.number().int().min(1).default(1) ,
        limit : z.coerce.number().int().min(1).max(100).default(10)
    }).strict()
}




export const updateCategoryValidation = {
    params: z.object({
        id: z.string().uuid()
    }),

    body: z.object({
        name: z.string().trim().min(2).max(100).optional(),

        description: z.string().trim().max(2000).optional()

    }).strict().refine(
        (data) => Object.keys(data).length > 0,
        {
            message: 'At least one field is required'
        }
    )
};


export const deleteCategoryValidation = {
    params: z.object({
        id: z.string().uuid()
    })
};