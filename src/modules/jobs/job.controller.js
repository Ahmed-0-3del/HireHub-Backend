import { Op } from 'sequelize'
import { CategoryModel } from '../../../DB/models/category.model.js'
import { handleError } from '../../middlewares/handleError.js'
import { AppError } from '../../utils/AppError.js'
import { JobModel } from '../../../DB/models/job.model.js'
import { CompanyMemberModel } from '../../../DB/models/company-member.model.js'
import { CompanyModel } from '../../../DB/models/company.model.js'
import { ApplicationModel } from '../../../DB/models/application.model.js'


export const createNewJob = handleError(
 async(req,res,next)=>{
    const user = req.user
    const data = req.body 
        
    // 1- Check if company already exists
    let company = await CompanyModel.findByPk(data.companyId)

    if(!company){
        return next(new AppError("Company not found", 404))
    }

    // 2-Check if user is membership in company
    let membership = await CompanyMemberModel.findOne({
        where : {
            companyId : data.companyId ,
            userId : user.id
        }
    })

    if(!membership){
        return next(new AppError("You are not a member of this company", 403))
    }

    // 3- Check if category already exists and active
    let category = await CategoryModel.findByPk(data.categoryId)

    if(!category){
        return next(new AppError("Category not found", 404))
    }

    if (!category.isActive) {
       return next(new AppError("Category is not active", 400));
    }

    // 4-Check salary
    if(
        data.minSalary !== undefined &&
        data.maxSalary !== undefined &&
        data.minSalary > data.maxSalary
    ){
        return next(new AppError("Minimum salary cannot be greater than maximum salary", 400))
    }

    // 5-Check applicationDeadline
    if(data.applicationDeadline && data.applicationDeadline <= new Date() ){
        return next(new AppError("Application deadline must be in the future", 400))
    }


   // 6-create job and response
    const addJob = await JobModel.create(data)

    return res.status(201).json({
        status: "Success",
        message: "Job created successfully",
        addJob
    })
     
}
)


export const getAllJobs = handleError(
    async(req,res,next)=>{

        const {
             page, 
             limit, 
             search , 
             experienceLevel , 
             workplaceType , 
             employmentType , 
             categoryId 
            } = req.query;


        const offset = (page - 1) * limit;
        const where = { status : "PUBLISHED" }

        if(search){
            where.title = { 
                [Op.like] : `%${search}%`
            }
        }

        if(categoryId){
            where.categoryId = categoryId
        }

        if(employmentType){
            where.employmentType = employmentType
        }

        if(workplaceType){
            where.workplaceType = workplaceType
        }

        if(experienceLevel){
            where.experienceLevel = experienceLevel
        }
        

        
        const jobs = await JobModel.findAndCountAll({
           where ,
           limit ,
           offset ,
           include : [
            {
                model : CompanyModel ,
                as : "company" ,
                attributes : ["id","name","website","logoUrl"]
            },
            {
                model: CategoryModel ,
                as : "category",
                attributes : ['id','name',]
            }
           ]
        })

        res.status(200).json({
            status: 'Success',
            totalJobs : jobs.count,
            totalPages : Math.ceil(jobs.count / limit),
            currentPage: page,
            jobs: jobs.rows
        });

    }
)


export const getJobById = handleError(
    async(req,res,next)=>{

        const { jobId } = req.params 

        let job = await JobModel.findOne({
            where : {
                id : jobId ,
                status : "PUBLISHED" ,
            } ,

            include : [
                {
                    model : CompanyModel ,
                    as : "company" ,
                    attributes : ["id","name","website","logoUrl"]
                },
                {
                    model: CategoryModel ,
                    as : "category",
                    attributes : ['id','name',]
                }
            ]
        })

        if(!job){
            return next(new AppError('Job not found', 404))
        }

        return res.status(200).json({
            status: 'Success',
            job
        })
    }
)


export const updateJob = handleError(

    async(req,res,next)=>{

        const { jobId } = req.params
        const data = req.body 
        const user = req.user

        // Check if job already exists
        let job = await JobModel.findByPk(jobId)

        if(!job){
            return next(new AppError('Job not found', 404))
        }

     // Check if user is already membership in company
        let membership = await CompanyMemberModel.findOne({
            where : {
                companyId : job.companyId ,
                userId : user.id
            }
        })

        if (!membership) {
            return next(new AppError("You are not allowed to update this job", 403));
        }

        // Check if user send category and Check if newCategory already exists
        if(data.categoryId){
            let newCategory = await CategoryModel.findByPk(data.categoryId)

            if(!newCategory){
                return next(new AppError("Category not found", 404))
            }

            if(!newCategory.isActive){
                return next(new AppError("Category is not active", 400))
            }
        }


     // Check if user send new Salary
     const minSalary = data.minSalary ?? job.minSalary 
     const maxSalary = data.maxSalary ?? job.maxSalary

     if(
        minSalary !== null &&
        maxSalary !== null &&
        Number(minSalary) > Number(maxSalary)
     ){
        return next(new AppError("Minimum salary cannot be greater than maximum salary", 400))
     }


     // Check if user send applicationDeadline
     if(data.applicationDeadline && data.applicationDeadline <= new Date() ){
        return next(new AppError("Application deadline must be in the future", 400));
     }



       await job.update(data);

        res.status(200).json({
            status: 'Success',
            message: 'Job updated successfully',
            job
        })
    }

)



export const deleteJob = handleError(
    async(req,res,next)=>{

        const { id } = req.params
        const user = req.user

        // Find job
        const job = await JobModel.findByPk(id)

        if(!job){
            return next(new AppError('Job not found', 404))
        }

        // Check company membership
        const membership = await CompanyMemberModel.findOne({
            where : {
                companyId : job.companyId,
                userId : user.id
            }
        })

        if(!membership){
            return next(new AppError("You are not allowed to delete this job", 403))
        }

        // Check applications
        const applicationsCount = await ApplicationModel.count({
            where : {
                jobId : job.id
            }
        })

        if(applicationsCount > 0){
          return next(new AppError("Cannot delete a job that has applications",400))
        }
        

         
        // Delete job
        await job.destroy();

        return res.status(200).json({
            status: 'Success',
            message: 'Job deleted successfully'
        })
    }
)


export const closeJob = handleError(
    async(req,res,next)=>{

        const { id } = req.params
        const user = req.user

        // Find job
        const job = await JobModel.findByPk(id)

        if(!job){
            return next(new AppError('Job not found', 404))
        }

        // Check company membership
        const membership = await CompanyMemberModel.findOne({
            where : {
                companyId : job.companyId,
                userId : user.id
            }
        })

        if(!membership){
            return next(new AppError("You are not allowed to delete this job", 403))
        }

         
        // Close Job
        await job.update({
            status : "CLOSED"
        });

         return res.status(200).json({
            status: 'Success',
            message: 'Job closed successfully',
            job
        })
    }
)



export const publishJob = handleError(
    async(req,res,next)=>{

        const { id } = req.params
        const user = req.user

        // Find job
        const job = await JobModel.findByPk(id)

        if(!job){
            return next(new AppError('Job not found', 404))
        }

        // Check company membership
        const membership = await CompanyMemberModel.findOne({
            where : {
                companyId : job.companyId,
                userId : user.id
            }
        })

        if(!membership){
            return next(new AppError("You are not allowed to delete this job", 403))
        }

      // Check name and description 
        if (!job.title || !job.description) {
           return next(new AppError("Job title and description are required", 400));
        }

     // Check category is found
     const category = await CategoryModel.findByPk(job.categoryId)
     if (!category || !category.isActive) {
        return next(new AppError("Job category is not available", 400));
     }

    
        // Publish Job
        await job.update({
            status : "PUBLISHED"
        });

         return res.status(200).json({
            status: 'Success',
            message: 'Job published successfully',
            job
        })
    }
)