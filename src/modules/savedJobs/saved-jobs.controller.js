import { handleError } from '../../middlewares/handleError.js'
import { AppError } from '../../utils/AppError.js'
import { JobModel } from '../../../DB/models/job.model.js'
import { CompanyModel } from '../../../DB/models/company.model.js'
import { SavedJobModel } from '../../../DB/models/saved-job.model.js'
import { CategoryModel } from '../../../DB/models/category.model.js'


export const saveJob = handleError(
 async(req,res,next)=>{
    const { jobId } = req.params
    const user = req.user
        
    // 1- Find Job
    const job = await JobModel.findByPk(jobId)

    if(!job){
        return next(new AppError("Job not found", 404))
    }

    // 2- Check Job Status
    if(job.status !== "PUBLISHED"){
        return next(new AppError("This job is not available", 400))
    }

    // 3- Check Existing Saved Job
    let existingSavedJob = await SavedJobModel.findOne({
        where : {
            userId : user.id ,
            jobId
        }
    })

    if (existingSavedJob) {
            return next(new AppError("Job already saved", 400));
    }


    // 4- Save Job
    const savedJob = await SavedJobModel.create({
            userId: user.id,
            jobId
    });


    // 5- response 
    return res.status(201).json({
            status: "Success",
            message: "Job saved successfully",
            savedJob
    });

}
)


export const getMySavedJobs = handleError(
    async(req,res,next)=>{

        const user = req.user
        const { page , limit } = req.query 
        const offset = (page - 1) * limit;

        const savedJobs = await SavedJobModel.findAndCountAll({
            where : { userId : user.id } ,
            limit ,
            offset ,
            include : [
                {
                    model : JobModel ,
                    as : "job",
                    include : [
                        {
                            model : CompanyModel,
                            as : "company",
                            attributes : ["id", "name", "logoUrl"]
                        },
                        {
                            model : CategoryModel ,
                            as : "category",
                            attributes : ["id", "name"]
                        }
                    ]
                }
            ],

            order : [["createdAt", "DESC"]]
        }) 


        return res.status(200).json({
            status: "Success",
            totalSavedJobs: savedJobs.count,
            totalPages: Math.ceil(savedJobs.count / limit),
            currentPage: page,
            savedJobs: savedJobs.rows
        });


    }
)


export const removeSavedJob = handleError(
    async(req,res,next)=>{

        const user = req.user
        const { jobId } = req.params 

        // Find Saved Job
        const savedJob = await SavedJobModel.findOne({
            where : {
                 userId : user.id ,
                 jobId
                } 
        }) 

        if (!savedJob) {
            return next(new AppError("Saved job not found", 404));
        }

        // Remove Saved Job
        await savedJob.destroy();

        return res.status(200).json({
            status: "Success",
            message: "Job removed from saved jobs successfully"
        });


    }
)



