
import express from "express";
import { allowTo, authenticate } from '../../middlewares/auth.middleware.js';
import { validate } from '../../middlewares/validate.js';
import { 
    applyJobValidation, 
    getAllMyApplicationsValidation,
    getApplicationByIdValidation,
    getJobsApplicationsValidation,
    updateApplicationStatusValidation
} from "./applications.validation.js";
import {
     applyForJob, 
     geApplicationById, 
     getAllMyApplications,
     getJobApplications,
     updateApplicationStatus
} from "./applications.controller.js";


const applicationsRoutes = express.Router();


applicationsRoutes.post("/:jobId/apply",
    authenticate,
    allowTo("JOB_SEEKER"),
    validate(applyJobValidation),
    applyForJob
)

applicationsRoutes.get("/my-applications",
    authenticate,
    allowTo("JOB_SEEKER"),
    validate(getAllMyApplicationsValidation),
    getAllMyApplications
)


applicationsRoutes.get("/:applicationId",
    authenticate,
    allowTo("JOB_SEEKER"),
    validate(getApplicationByIdValidation),
    geApplicationById
);



applicationsRoutes.get("/:jobId/applications",
    authenticate,
    validate(getJobsApplicationsValidation),
    getJobApplications
);


applicationsRoutes.patch("/:applicationId/status",
    authenticate,
    validate(updateApplicationStatusValidation),
    updateApplicationStatus
);







export default applicationsRoutes ;

