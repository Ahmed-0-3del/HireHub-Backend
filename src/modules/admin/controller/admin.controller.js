import { Op } from "sequelize";
import { UserModel } from "../../../../DB/models/users.model.js";
import { handleError } from "../../../middlewares/handleError.js";
import { AppError } from "../../../utils/AppError.js";
import { CompanyModel } from "../../../../DB/models/company.model.js";
import { CompanyMemberModel } from "../../../../DB/models/company-member.model.js";
import { JobModel } from "../../../../DB/models/job.model.js";
import { dbConn } from "../../../../DB/dbConnection.js";
import { NotificationModel } from "../../../../DB/models/notification.model.js";
import { CategoryModel } from "../../../../DB/models/category.model.js";
import { ApplicationModel } from "../../../../DB/models/application.model.js";

export const getAllUsers = handleError(async (req, res, next) => {
  const { page, limit, search, role, isActive } = req.query;

  // Calculate pagination
  const offset = (page - 1) * limit;

  // Build where conditions
  const where = {};

  // Search by name or email
  if (search) {
    where[Op.or] = [
      {
        name: { [Op.like]: `%${search}%` },
      },
      {
        email: { [Op.like]: `%${search}%` },
      },
    ];
  }

  // Filter by role
  if (role) {
    where.role = role;
  }

  // Filter by account status
  if (isActive !== undefined) {
    where.isActive = isActive === "true";
  }

  // Get users from database
  const { count, rows } = await UserModel.findAndCountAll({
    where,
    attributes: [
      "id",
      "name",
      "email",
      "role",
      "isActive",
      "isVerified",
      "createdAt",
    ],
    limit,
    offset,
    order: [["createdAt", "DESC"]],
  });

  // 5. Send response
  return res.status(200).json({
    status: "success",
    results: rows.length,
    pagination: {
      totalUsers: count,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      limit,
    },
    users: rows,
  });
});

export const getUserById = handleError(async (req, res, next) => {
  const { userId } = req.params;

  const user = await UserModel.findByPk(userId, {
    attributes: [
      "id",
      "name",
      "email",
      "role",
      "isActive",
      "isVerified",
      "createdAt",
      "updatedAt",
    ],
  });

  if (!user) {
    return next(new AppError("User not found", 404));
  }

  return res.status(200).json({
    status: "success",
    user,
  });
});

export const updateUserStatus = handleError(async (req, res, next) => {
  // 1. Get user ID and new status
  const { userId } = req.params;
  const { isActive } = req.body;

  // 2. Find user
  const user = await UserModel.findByPk(userId);

  if (!user) {
    return next(new AppError("User not found", 404));
  }

  // 3. Update user status
  await user.update({
    isActive,
  });

  // 4. Send response
  return res.status(200).json({
    status: "success",
    message: isActive
      ? "User account activated successfully"
      : "User account deactivated successfully",

    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    },
  });
});

export const getAllCompanies = handleError(async (req, res, next) => {
  // 1- Get query data
  const { page, limit, search, isVerified } = req.query;

  // 2- Calculate offset
  const offset = (page - 1) * limit;

  // 3- Create where object
  const where = {};

  // 4- Search by company name
  if (search) {
    where.name = {
      [Op.like]: `%${search}%`,
    };
  }

  // 5- Filter by verification status
  if (isVerified !== undefined) {
    where.isVerified = isVerified === "true";
  }

  // 6- Get companies
  const { count, rows } = await CompanyModel.findAndCountAll({
    where,
    attributes: [
      "id",
      "name",
      "industry",
      "website",
      "logoUrl",
      "location",
      "companySize",
      "isVerified",
      "createdAt",
    ],
    limit,
    offset,
    order: [["createdAt", "DESC"]],
  });

  // 7- Send response
  return res.status(200).json({
    status: "success",
    results: rows.length,
    pagination: {
      totalCompanies: count,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      limit,
    },
    companies: rows,
  });
});

export const getCompanyById = handleError(async (req, res, next) => {
  // 1- Get company ID
  const { companyId } = req.params;

  // 2- Find company with members and jobs
  const company = await CompanyModel.findByPk(companyId, {
    include: [
      {
        model: CompanyMemberModel,
        as: "memberships",
        attributes: ["id", "memberRole", "createdAt"],

        include: [
          {
            model: UserModel,
            as: "user",
            attributes: ["id", "name", "email", "role"],
          },
        ],
      },

      {
        model: JobModel,
        as: "jobs",
        attributes: [
          "id",
          "title",
          "employmentType",
          "workplaceType",
          "status",
          "createdAt",
        ],
      },
    ],
  });

  // 3- Check if company exists
  if (!company) {
    return next(new AppError("Company not found", 404));
  }

  // 4- Send response
  return res.status(200).json({
    status: "success",
    company,
  });
});

export const updateCompanyVerification = handleError(async (req, res, next) => {
  // 1- Get data
  const { companyId } = req.params;
  const { isVerified } = req.body;

  // 2- Find company
  const company = await CompanyModel.findByPk(companyId);

  if (!company) {
    return next(new AppError("Company not found", 404));
  }

  // 3- Check if status is already the same
  if (company.isVerified === isVerified) {
    return res.status(200).json({
      status: "success",
      message: "Company verification status is already updated",
      company,
    });
  }

  // 4- Update company and create notifications
  await dbConn.transaction(async (transaction) => {
    await company.update({ isVerified }, { transaction });

    // Notify company members only when verified
    if (isVerified) {
      const memberships = await CompanyMemberModel.findAll({
        where: {
          companyId: company.id,
        },
        attributes: ["userId"],
        transaction,
      });

      const notifications = memberships.map((membership) => ({
        userId: membership.userId,
        type: "COMPANY_VERIFIED",
        title: "Company Verified",
        message: `Your company ${company.name} has been verified successfully.`,
        link: `/companies/${company.id}`,
      }));

      if (notifications.length > 0) {
        await NotificationModel.bulkCreate(notifications, { transaction });
      }
    }
  });

  // 5- Send response
  return res.status(200).json({
    status: "success",
    message: isVerified
      ? "Company verified successfully"
      : "Company verification removed successfully",
    company,
  });
});

export const getAllJobs = handleError(async (req, res, next) => {
  // 1- Get query data
  const {
    page,
    limit,
    search,
    status,
    employmentType,
    workplaceType,
    companyId,
  } = req.query;

  // 2- Calculate offset
  const offset = (page - 1) * limit;

  // 3- Prepare filters
  const where = {};

  // 4- Search by job title
  if (search) {
    where.title = {
      [Op.like]: `%${search}%`,
    };
  }

  // 5- Filter by status
  if (status) {
    where.status = status;
  }

  // 6- Filter by employment type
  if (employmentType) {
    where.employmentType = employmentType;
  }

  // 7- Filter by workplace type
  if (workplaceType) {
    where.workplaceType = workplaceType;
  }

  // 8- Filter by company
  if (companyId) {
    where.companyId = companyId;
  }

  // 9- Get jobs
  const { count, rows } = await JobModel.findAndCountAll({
    where,

    attributes: [
      "id",
      "title",
      "employmentType",
      "workplaceType",
      "experienceLevel",
      "minSalary",
      "maxSalary",
      "salaryCurrency",
      "status",
      "createdAt",
    ],

    include: [
      {
        model: CompanyModel,
        as: "company",
        attributes: ["id", "name", "logoUrl"],
      },

      {
        model: CategoryModel,
        as: "category",
        attributes: ["id", "name"],
      },
    ],

    limit,
    offset,

    order: [["createdAt", "DESC"]],
  });

  // 10- Send response
  return res.status(200).json({
    status: "success",
    results: rows.length,
    pagination: {
      totalJobs: count,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      limit,
    },

    jobs: rows,
  });
});

export const getJobById = handleError(async (req, res, next) => {
  // 1- Get job ID
  const { jobId } = req.params;

  // 2- Find job
  const job = await JobModel.findByPk(jobId, {
    include: [
      {
        model: CompanyModel,
        as: "company",
        attributes: ["id", "name", "logoUrl", "location", "isVerified"],
      },

      {
        model: CategoryModel,
        as: "category",
        attributes: ["id", "name"],
      },

      {
        model: ApplicationModel,
        as: "applications",
        attributes: ["id"],
      },
    ],
  });

  // 3- Check if job exists
  if (!job) {
    return next(new AppError("Job not found", 404));
  }

  // 4- Convert job to plain object
  const jobData = job.toJSON();

  // 5- Calculate applications count
  const applicationsCount = jobData.applications.length;

  // 6- Remove applications array
  delete jobData.applications;

  // 7- Send response
  return res.status(200).json({
    status: "success",
    job: {
      ...jobData,
      applicationsCount,
    },
  });
});

export const cancelJob = handleError(async (req, res, next) => {
  // 1- Get job ID
  const { jobId } = req.params;

  // 2- Find job
  const job = await JobModel.findByPk(jobId);

  // 3- Check if job exists
  if (!job) {
    return next(new AppError("Job not found", 404));
  }

  // 4- Check if job is already cancelled
  if (job.status === "CANCELLED") {
    return next(new AppError("Job is already cancelled", 400));
  }

  // 5- Cancel job
  await job.update({
    status: "CANCELLED",
  });

  // 6- Send response
  return res.status(200).json({
    status: "success",
    message: "Job cancelled successfully",
    job,
  });
});
