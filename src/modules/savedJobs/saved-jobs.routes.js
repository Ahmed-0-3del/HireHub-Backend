
import express from "express";
import { allowTo, authenticate } from '../../middlewares/auth.middleware.js';
import { validate } from '../../middlewares/validate.js';
import { getMySavedJobsValidation, removeSavedJobValidation, saveJobValidation } from "./saved-jobs.validation.js";
import { getMySavedJobs, removeSavedJob, saveJob } from "./saved-jobs.controller.js";

const savedJobsRoutes = express.Router();


savedJobsRoutes.post("/:jobId",
    authenticate,
    allowTo("JOB_SEEKER"),
    validate(saveJobValidation),
    saveJob
);



savedJobsRoutes.get("/",
    authenticate,
    allowTo("JOB_SEEKER"),
    validate(getMySavedJobsValidation),
    getMySavedJobs
)



savedJobsRoutes.delete("/:jobId",
    authenticate,
    allowTo("JOB_SEEKER"),
    validate(removeSavedJobValidation),
    removeSavedJob
);







export default savedJobsRoutes ;

