
import express from "express";
import { authenticate } from '../../middlewares/auth.middleware.js';
import { validate } from '../../middlewares/validate.js';
import {
     closeJobValidation,
     createJobValidation, 
     deleteJobValidation, 
     getAllJobsValidation,
     getJobByIdValidation,
     publishJobValidation,
     updateJobValidation,
} from "./job.validation.js";
import {
     closeJob,
     createNewJob, 
     deleteJob, 
     getAllJobs,
     getJobById,
     publishJob,
     updateJob,
} from "./job.controller.js";



const jobsRoutes = express.Router();

jobsRoutes.post("/",
    authenticate,
    validate(createJobValidation),
    createNewJob
)


jobsRoutes.get("/" ,
    validate(getAllJobsValidation),
     getAllJobs
)

jobsRoutes.get("/:jobId",
    validate(getJobByIdValidation),
    getJobById
)

jobsRoutes.patch("/:jobId",
    authenticate,
    validate(updateJobValidation),
    updateJob
)

jobsRoutes.delete("/:id",
    authenticate,
    validate(deleteJobValidation),
    deleteJob
)


jobsRoutes.patch("/:id/close",
    authenticate,
    validate(closeJobValidation),
    closeJob
)


jobsRoutes.patch("/:id/publish",
    authenticate,
    validate(publishJobValidation),
    publishJob
)






export default jobsRoutes ;

