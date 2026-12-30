import { handleError } from '../../middlewares/handleError.js'
import { AppError } from '../../utils/AppError.js'
import { JobModel } from '../../../DB/models/job.model.js'
import { CompanyMemberModel } from '../../../DB/models/company-member.model.js'
import { CompanyModel } from '../../../DB/models/company.model.js'
import { ApplicationModel } from '../../../DB/models/application.model.js'
import { UserModel } from '../../../DB/models/users.model.js'
import { NotificationModel } from '../../../DB/models/notification.model.js'




export const getMyNotifications = handleError(
    async(req,res,next)=>{

        const user = req.user
        const { page , limit } = req.query 
        const offset = (page - 1) * limit;

        const notifications = await NotificationModel.findAndCountAll({
            where : { userId : user.id } ,
            limit ,
            offset , 
            order: [["createdAt", "DESC"]]
        })

         return res.status(200).json({
            status: "Success",
            totalNotifications: notifications.count,
            totalPages: Math.ceil(notifications.count / limit),
            currentPage: page,
            notifications: notifications.rows
        });

    }
)



export const markNotificationAsRead = handleError(
    async(req,res,next)=>{

        const user = req.user 
        const { notificationId } = req.params

        // Find notification
        let notification = await NotificationModel.findOne({
            where : { 
                id : notificationId ,
                userId : user.id
            }
        })

        if(!notification){
            return next(new AppError("Notification not found", 404));
        }

        // Mark as read
        await notification.update({
            isRead: true,
            readAt: new Date()
        });


        return res.status(200).json({
            status: "Success",
            message: "Notification marked as read",
            notification
        });

    }
)


export const markAllNotificationsAsRead = handleError(
    async (req, res, next) => {

        // Update all unread notifications
        const [updatedCount] = await NotificationModel.update(
            {
                isRead: true,
                readAt: new Date()
            },
            {
                where: {
                    userId: req.user.id,
                    isRead: false
                }
            }
        );

        return res.status(200).json({
            status: "Success",
            message: "All notifications marked as read",
            updatedCount
        });
    }
);



export const deleteNotification = handleError(
    async (req, res, next) => {

        const { notificationId } = req.params;

        // Find notification
        const notification = await NotificationModel.findOne({
            where: {
                id: notificationId,
                userId: req.user.id
            }
        });

        if (!notification) {
            return next(new AppError("Notification not found", 404));
        }

        // Delete notification
        await notification.destroy();

        return res.status(200).json({
            status: "Success",
            message: "Notification deleted successfully"
        });
    }
);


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
                    attributes : ["id","name"],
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
                    as : "user" ,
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


        // Update Application Status
        await application.update({
            status
        })

       // response 
        return res.status(200).json({
            status: "Success",
            message: "Application status updated successfully",
            application
        });
    }

)

