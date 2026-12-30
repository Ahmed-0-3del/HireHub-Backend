import { ApplicationModel } from "../../../../DB/models/application.model.js";
import { CompanyModel } from "../../../../DB/models/company.model.js";
import { JobModel } from "../../../../DB/models/job.model.js";
import { UserModel } from "../../../../DB/models/users.model.js";
import { handleError } from "../../../middlewares/handleError.js";


export const getAdminDashboard = handleError(
    async (req, res, next) => {

        // 1- Users Statistics
        const [
            totalUsers,
            totalJobSeekers,
            totalRecruiters,
            totalAdmins,
            activeUsers,
            inactiveUsers
        ] = await Promise.all([

            UserModel.count(),

            UserModel.count({
                where: { role: "JOB_SEEKER" }
            }),

            UserModel.count({
                where: { role: "RECRUITER" }
            }),

            UserModel.count({
                where: { role: "ADMIN" }
            }),

            UserModel.count({
                where: { isActive: true }
            }),

            UserModel.count({
                where: { isActive: false }
            })

        ]);

        // 2- Companies Statistics
        const [
            totalCompanies,
            verifiedCompanies,
            unverifiedCompanies
        ] = await Promise.all([

            CompanyModel.count(),

            CompanyModel.count({
                where: { isVerified: true }
            }),

            CompanyModel.count({
                where: { isVerified: false }
            })

        ]);

        // 3- Jobs Statistics
        const [
            totalJobs,
            publishedJobs,
            draftJobs,
            closedJobs,
            cancelledJobs
        ] = await Promise.all([

            JobModel.count(),

            JobModel.count({
                where: { status: "PUBLISHED" }
            }),

            JobModel.count({
                where: { status: "DRAFT" }
            }),

            JobModel.count({
                where: { status: "CLOSED" }
            }),

            JobModel.count({
                where: { status: "CANCELLED" }
            })

        ]);

        // 4- Applications Statistics
        const [
            totalApplications,
            pendingApplications,
            reviewingApplications,
            shortlistedApplications,
            interviewApplications,
            acceptedApplications,
            rejectedApplications,
            withdrawnApplications
        ] = await Promise.all([

            ApplicationModel.count(),

            ApplicationModel.count({
                where: { status: "PENDING" }
            }),

            ApplicationModel.count({
                where: { status: "REVIEWING" }
            }),

            ApplicationModel.count({
                where: { status: "SHORTLISTED" }
            }),

            ApplicationModel.count({
                where: { status: "INTERVIEW" }
            }),

            ApplicationModel.count({
                where: { status: "ACCEPTED" }
            }),

            ApplicationModel.count({
                where: { status: "REJECTED" }
            }),

            ApplicationModel.count({
                where: { status: "WITHDRAWN" }
            })

        ]);

        // 5- Send Response
         return res.status(200).json({
            status: "success",

            dashboard: {

                users: {
                    total: totalUsers,
                    jobSeekers: totalJobSeekers,
                    recruiters: totalRecruiters,
                    admins: totalAdmins,
                    active: activeUsers,
                    inactive: inactiveUsers
                },

                companies: {
                    total: totalCompanies,
                    verified: verifiedCompanies,
                    unverified: unverifiedCompanies
                },

                jobs: {
                    total: totalJobs,
                    published: publishedJobs,
                    draft: draftJobs,
                    closed: closedJobs,
                    cancelled: cancelledJobs
                },

                applications: {
                    total: totalApplications,
                    pending: pendingApplications,
                    reviewing: reviewingApplications,
                    shortlisted: shortlistedApplications,
                    interview: interviewApplications,
                    accepted: acceptedApplications,
                    rejected: rejectedApplications,
                    withdrawn: withdrawnApplications
                }

            }
        });
    }
);



