import { handleError } from "../../../middlewares/handleError.js";
import { AppError } from "../../../utils/AppError.js";
import { UserModel } from "../../../../DB/models/users.model.js";
import { sendEmail } from "../../../utils/email.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";
import crypto from "crypto";

export const register = handleError(async (req, res, next) => {
  const data = req.body;

  // Check if email already exists
  const isFound = await UserModel.findOne({
    where: {
      email: data.email,
    },
  });

  if (isFound) {
    return next(new AppError("Email already exists", 409));
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // create && hash for verificationCode
  const verificationCode = crypto.randomInt(100000, 1000000).toString();
  const verificationCodeHash = await bcrypt.hash(verificationCode, 10);
  const verificationCodeExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

  // Create new user
  const newUser = await UserModel.create({
    ...data,
    password: hashedPassword,
    verificationCodeHash,
    verificationCodeExpiresAt,
  });

  // Send Email
  await sendEmail(
    data.email,
    "HireHub - Email Verification",
    `
             <h2>Welcome to HireHub!</h2>
             <p>Your verification code is:</p>
             <h1>${verificationCode}</h1>
             <p>This code expires in 10 minutes.</p>
            `,
  );

  res.status(201).json({
    status: "Success",
    message: "Account created successfully",
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    },
  });
});

export const login = handleError(async (req, res, next) => {
  let { email, password } = req.body;


  // Check if email already exists
  let user = await UserModel.findOne({
    where: { email },
  });


  if (!user) {
    return next(new AppError("Invalid email or password", 401));
  }

  // compar password
  let isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return next(new AppError("Invalid email or password", 401));
  }

  if (!user.isActive) {
    return next(new AppError("Your account is deactivated", 403));
  }

  if (!user.isVerified) {
    return next(new AppError("Please verify your email first", 403));
  }

  // create token
  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    },
  );

  // res
  res.status(200).json({
    status: "Success",
    message: "Login successful",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});
