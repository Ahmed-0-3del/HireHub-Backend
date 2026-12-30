import express from "express";
import { allowTo, authenticate } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.js";
import {
  cancelJobValidation,
  getAllCompaniesValidation,
  getAllJobsValidation,
  getAllUsersValidation,
  getCompanyByIdValidation,
  getJobByIdValidation,
  getUserByIdValidation,
  updateCompanyVerificationValidation,
  updateUserStatusValidation,
} from "./admin.validation.js";
import {
  cancelJob,
  getAllCompanies,
  getAllJobs,
  getAllUsers,
  getCompanyById,
  getJobById,
  getUserById,
  updateCompanyVerification,
  updateUserStatus,
} from "./controller/admin.controller.js";
import { getAdminDashboard } from "./controller/dashboard.controller.js";

const adminRoutes = express.Router();

adminRoutes.get(
  "/users",
  authenticate,
  allowTo("ADMIN"),
  validate(getAllUsersValidation),
  getAllUsers,
);

adminRoutes.get(
  "/users/:userId",
  authenticate,
  allowTo("ADMIN"),
  validate(getUserByIdValidation),
  getUserById,
);

adminRoutes.patch(
  "/users/:userId/status",
  authenticate,
  allowTo("ADMIN"),
  validate(updateUserStatusValidation),
  updateUserStatus,
);

adminRoutes.get(
  "/companies",
  authenticate,
  allowTo("ADMIN"),
  validate(getAllCompaniesValidation),
  getAllCompanies,
);

adminRoutes.get(
  "/companies/:companyId",
  authenticate,
  allowTo("ADMIN"),
  validate(getCompanyByIdValidation),
  getCompanyById,
);

adminRoutes.patch(
  "/companies/:companyId/verification",
  authenticate,
  allowTo("ADMIN"),
  validate(updateCompanyVerificationValidation),
  updateCompanyVerification,
);

adminRoutes.get(
  "/jobs",
  authenticate,
  allowTo("ADMIN"),
  validate(getAllJobsValidation),
  getAllJobs,
);

adminRoutes.get(
  "/jobs/:jobId",
  authenticate,
  allowTo("ADMIN"),
  validate(getJobByIdValidation),
  getJobById,
);

adminRoutes.patch(
  "/jobs/:jobId/cancel",
  authenticate,
  allowTo("ADMIN"),
  validate(cancelJobValidation),
  cancelJob,
);


// dashboard 
adminRoutes.get("/dashboard",
    authenticate,
    allowTo("ADMIN"),
    getAdminDashboard
);



export default adminRoutes ;
