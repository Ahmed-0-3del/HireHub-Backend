
import express from "express";
import { allowTo, authenticate } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.js";
import { createProfileValidation, getProfileByIdValidation, updateProfileValidation } from "./profiles.validation.js";
import { createProfile, getMyProfile, getProfileById, updateMyProfile, uploadMyResume } from "./controllers/profiles.controller.js";
import { uploadResume } from "../../middlewares/uploadResume.js";


const profileRoutes = express.Router();

profileRoutes.post("/create",
    authenticate,
    validate(createProfileValidation),
    createProfile
)

profileRoutes.get("/",authenticate,getMyProfile)

profileRoutes.patch("/update",
    authenticate,
    validate(updateProfileValidation),
    updateMyProfile
)

profileRoutes.get("/:id",
    authenticate,
    allowTo('RECRUITER', 'ADMIN'),
    validate(getProfileByIdValidation),
    getProfileById
)

profileRoutes.patch("/me/resume",
    authenticate,
    uploadResume,
    uploadMyResume
)


export default profileRoutes ;