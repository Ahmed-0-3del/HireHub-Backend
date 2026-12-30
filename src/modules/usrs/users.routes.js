

import express from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { changePassword, deactivateAccount, getMyData, updateMe } from "./users.controller.js";
import { validate } from "../../middlewares/validate.js";
import { changePasswordValidatin, updateMeValidatin } from "./users.validation.js";


const userRoutes = express.Router();

userRoutes.get("/me",authenticate,getMyData)
userRoutes.patch("/me",authenticate,validate(updateMeValidatin),updateMe)
userRoutes.post("/me/change-password",
    authenticate,
    validate(changePasswordValidatin),
    changePassword
)

userRoutes.patch("/me/deactivate",authenticate,deactivateAccount)



export default userRoutes ;
