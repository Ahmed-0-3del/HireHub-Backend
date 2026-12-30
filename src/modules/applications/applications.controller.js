import { handleError } from '../../middlewares/handleError.js'
import { AppError } from '../../utils/AppError.js'
import { JobModel } from '../../../DB/models/job.model.js'
import { CompanyMemberModel } from '../../../DB/models/company-member.model.js'
import { CompanyModel } from '../../../DB/models/company.model.js'
import { ApplicationModel } from '../../../DB/models/application.model.js'
import { UserModel } from '../../../DB/models/users.model.js'
import { NotificationModel } from '../../../DB/models/notification.model.js'
import { dbConn } from '../../../DB/dbConnection.js'



export const applyForJob = handleError(
 async(req,res,next)=>{
    const user = req.user
    const { jobId } = req.params
    const { resumeUrl, coverLetter }  = req.body 
        
    // 1- Find Job
    const job = await JobModel.findByPk(jobId)

    if(!job){
        return next(new AppError("Job not found", 404))
    }

    // 2- Check Job Status
    if(job.status !== "PUBLISHED"){
        return next(new AppError("This job is not available", 400))
    }

    // 3- Check Application Deadline
    if(job.applicationDeadline && job.applicationDeadline <= new Date()){
        return next(new AppError("Application deadline has passed", 400))
    }

    // 4- Check if user has application
    const existingApplication = await ApplicationModel.findOne({
        where : {
            jobId ,
            applicantId: user.id
        }
    })

    if(existingApplication){
        return next(new AppError("You have already applied for this job", 400));
    }


    const transaction = await dbConn.transaction();
    try {

        const application = await ApplicationModel.create({
            jobId ,
            applicantId : user.id,
            resumeUrl,
            coverLetter
        }, 
        { transaction }
        );

        let members = await CompanyMemberModel.findAll({
           where : { companyId : job.companyId }, transaction
        })

        for (const member of members) {

        if (member.userId === user.id) {
            continue;
        }

        await NotificationModel.create(
            {
                userId: member.userId,
                type: "APPLICATION_RECEIVED",
                title: "New Job Application",
                message: `${user.name} applied for your job: ${job.title}`,
                link: `/applications/${application.id}`
            },
            { transaction }
        );

    }
    await transaction.commit();

    return res.status(201).json({
        status: "Success",
        message: "Application submitted successfully",
        application
    });

    } catch (error) {
        await transaction.rollback();
        throw error;
    }


}
)


export const getAllMyApplications = handleError(
    async(req,res,next)=>{

        const user = req.user
        const { page , limit } = req.query 
        const offset = (page - 1) * limit;

        const applications = await ApplicationModel.findAndCountAll({
            where : { applicantId : user.id } ,
            limit ,
            offset ,

            include : [
                {
                    model : JobModel ,
                    as : "job",
                    attributes : ["id","title"],
                    include : [
                        {
                            model : CompanyModel,
                            as : "company",
                            attributes : ["id", "name", "logoUrl"]
                        }
                    ]
                }
            ],

            order : [["appliedAt", "DESC"]]
        }) 
    

        

        return res.status(200).json({
            status: 'Success',
            totalApplications : applications.count,
            totalPages : Math.ceil(applications.count / limit),
            currentPage: page,
            applications: applications.rows
        });

    }
)




export const geApplicationById = handleError(
    async(req,res,next)=>{

        const { applicationId } = req.params 
        const user = req.user

        let application = await ApplicationModel.findOne({
            where : {
                id : applicationId ,
                applicantId : user.id
            } ,

            include : [
                {
                    model : JobModel ,
                    as : "job" ,
                    attributes : ["id","title"],
                    include : [
                        {
                            model : CompanyModel ,
                            as : "company",
                            attributes : ["id", "name", "logoUrl"]
                        }
                    ]
                },
            ]
        })

        if(!application){
            return next(new AppError('Application not found', 404))
        }

        return res.status(200).json({
            status: 'Success',
            application
        })
    }
)



export const getJobApplications = handleError(
    async(req,res,next)=>{

        const { jobId } = req.params 
        const { page , limit } = req.query
        const user = req.user
        // pagination
        const offset = ( page - 1 ) * limit

        // Find Job
        let job = await JobModel.findByPk(jobId)

        if(!job){
            return next(new AppError("Job not found", 404))
        }

        // Check Company Membership
        let membership = await CompanyMemberModel.findOne({
            where : {
                companyId : job.companyId,
                userId : user.id
            }
        })

        if(!membership){
            return next(new AppError("You are not allowed to view these applications", 403))
        }

        // Get Applications
        let applications = await ApplicationModel.findAndCountAll({
            where : {
                jobId : job.id
            } ,
            limit ,
            offset ,

            include : [
                {
                    model : UserModel ,
                    as : "applicant" ,
                    attributes : ["id","name","email"],
                },
            ] ,
            order: [["appliedAt", "DESC"]]
        })


      // response 
      return res.status(200).json({
            status: "Success",
            totalApplications: applications.count,
            totalPages: Math.ceil(applications.count / limit),
            currentPage: page,
            applications: applications.rows
        });
    }
)


export const updateApplicationStatus = handleError(

    async(req,res,next)=>{

        const { applicationId } = req.params
        const { status } = req.body 
        const user = req.user

      // Find Application 
       let application = await ApplicationModel.findByPk(applicationId)

       if(!application){
         return next(new AppError('Application not found', 404))
       }

       // Find Job
       let job = await JobModel.findByPk(application.jobId)

       if(!job){
         return next(new AppError('Job not found', 404))
       }


       // Check Company Membership
        let membership = await CompanyMemberModel.findOne({
            where : {
                companyId : job.companyId ,
                userId : user.id
            }
        })

        if (!membership) {
            return next(new AppError("You are not allowed to update this application", 403));
        }


       const transaction = await dbConn.transaction();

        try {

            // 1- Update Application Status
            await application.update(
                {
                    status: status
                },
                { transaction }
            );

            // 2- Create Notification
            await NotificationModel.create(
                {
                    userId: application.applicantId,
                    type: "APPLICATION_STATUS_UPDATED",
                    title: "Application Status Updated",
                    message: `Your application for ${job.title} has been updated to ${application.status}.`,
                    link: `/applications/${application.id}`
                },
                { transaction }
            );

            // 3- Commit Transaction
            await transaction.commit();

            return res.status(200).json({
                status: "Success",
                message: "Application status updated successfully",
                application
            });

        } catch (error) {

            await transaction.rollback();
            throw error;
        }


    }

)

