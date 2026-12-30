import { Op } from 'sequelize'
import { CategoryModel } from '../../../DB/models/category.model.js'
import { handleError } from '../../middlewares/handleError.js'
import { AppError } from '../../utils/AppError.js'
import slugify from 'slugify'
import { JobModel } from '../../../DB/models/job.model.js'



export const createCategory = handleError(
    async(req,res,next)=>{
        const { name , description } = req.body 

        // generate slug
        let slug = slugify(name,{ lower:true , strict:true })

        // Check if category already exists
        const existingCategory = await CategoryModel.findOne({
            where : { name }
        })

        if(existingCategory){
            return next(new AppError('Category already exists', 409))
        }

    // Create category
    let newCategory = await CategoryModel.create({
        name ,
        slug ,
        description
    })

    res.status(201).json({
        status: 'Success',
        message: 'Category created successfully',
        newCategory
    })


    }
)


export const getAllCategory = handleError(
    async(req,res,next)=>{

        const { page, limit, search } = req.query;
        const offset = (page - 1) * limit;
        const where = {}

        if(search){
            where.name = {
                [Op.like] : `%${search}%`
            }
        }

        
        const categories = await CategoryModel.findAndCountAll({
            where ,
            limit ,
            offset
        })

        res.status(200).json({
            status: 'Success',
            totalCategory : categories.count,
            totalPges:Math.ceil(categories.count / limit),
            currentPage : page ,
            categories : categories.rows 
        });

    }
)


export const getCategoryById = handleError(
    async(req,res,next)=>{

        const { id } = req.params 

        let category = await CategoryModel.findByPk(id)

        if(!category){
            return next(new AppError('Category not found', 404))
        }

        res.status(200).json({
            status: 'Success',
            category
        })
    }
)


export const updateCategory = handleError(

    async(req,res,next)=>{

        const { id } = req.params
        const { name , description } = req.body 

        // Check if category already exists
        let category = await CategoryModel.findByPk(id)

        if(!category){
            return next(new AppError('Category not found', 404))
        }

        if(name){
            category.name = name ,
            category.slug = slugify(name , {lower:true,strict:true})
        }

        if (description !== undefined) {
            category.description = description;
        }

        await category.save();

        res.status(200).json({
            status: 'Success',
            message: 'Category updated successfully',
            category
        })
    }

)



export const deleteCategory = handleError(
    async(req,res,next)=>{

        const { id } = req.params

        // Find Category
        const category = await CategoryModel.findByPk(id)

        if(!category){
            return next(new AppError('Category not found', 404))
        }
        

         // Check related jobs
         let jobsCount = await JobModel.count({
            where : { categoryId : id }
         })

         if(jobsCount > 0 ){
            return next(new AppError('Cannot delete category because it has related jobs',409))
         }

        // Delete category
        await category.destroy();

        res.status(200).json({
            status: 'Success',
            message: 'Category deleted successfully'
        })
    }
)