import express from "express";
import { validate } from "../../middlewares/validate.js";
import { forgotPasswordSchema, loginValidation, registerValidation, resendVerificationCodeSchema, resetPasswordSchema, verifyEmailSchema } from "./auth.validation.js";
import { login, register } from "./controllers/auth.controller.js";
import { resendVerificationCode, verifyEmail } from "./controllers/verifyEmail.controller.js";
import { forgotPasswordLimiter, resendCodeLimiter, resetPasswordLimiter, verifyEmailLimiter } from "../../middlewares/authLimiter.js";
import { forgotPassword, restPassword } from "./controllers/forgotPassword.controller.js";

const authRoutes = express.Router();

authRoutes.post("/register", validate(registerValidation), register);
authRoutes.post("/login", validate(loginValidation), login);

authRoutes.post("/verify-email",
    verifyEmailLimiter,
    validate(verifyEmailSchema),
    verifyEmail
)

authRoutes.post("/resend-verification-code",
    resendCodeLimiter,
    validate(resendVerificationCodeSchema),
    resendVerificationCode
)

authRoutes.post("/forgot-password",
    forgotPasswordLimiter,
    validate(forgotPasswordSchema),
    forgotPassword
)

authRoutes.post("/reset-password",
    resetPasswordLimiter,
    validate(resetPasswordSchema),
    restPassword
)

export default authRoutes;
