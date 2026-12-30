
import { ApplicationModel } from "./application.model.js";
import { CategoryModel } from "./category.model.js";
import { CompanyMemberModel } from "./company-member.model.js";
import { CompanyModel } from "./company.model.js";
import { JobModel } from "./job.model.js";
import { NotificationModel } from "./notification.model.js";
import { ProfileModel } from "./profile.model.js";
import { SavedJobModel } from "./saved-job.model.js";
import { UserModel } from "./users.model.js";


// 1. User <==> Profile (One-to-One)

UserModel.hasOne(ProfileModel, {
  foreignKey: "userId",
  as: "profile",
  onDelete: "CASCADE",
});

ProfileModel.belongsTo(UserModel, {
  foreignKey: "userId",
  as: "user",
});


// 2. User <==> Company (Many-to-Many)
// Through CompanyMember

UserModel.hasMany(CompanyMemberModel, {
  foreignKey: "userId",
  as: "companyMemberships",
  onDelete: "CASCADE",
});

CompanyMemberModel.belongsTo(UserModel, {
  foreignKey: "userId",
  as: "user",
});

CompanyModel.hasMany(CompanyMemberModel, {
  foreignKey: "companyId",
  as: "memberships",
  onDelete: "CASCADE",
});

CompanyMemberModel.belongsTo(CompanyModel, {
  foreignKey: "companyId",
  as: "company",
});

UserModel.belongsToMany(CompanyModel, {
  through: CompanyMemberModel,
  foreignKey: "userId",
  otherKey: "companyId",
  as: "companies",
  constraints: false,
});

CompanyModel.belongsToMany(UserModel, {
  through: CompanyMemberModel,
  foreignKey: "companyId",
  otherKey: "userId",
  as: "members",
  constraints: false,
});


// 3. Company <==> Job (One-to-Many)

CompanyModel.hasMany(JobModel, {
  foreignKey: "companyId",
  as: "jobs",
  onDelete: "RESTRICT",
});

JobModel.belongsTo(CompanyModel, {
  foreignKey: "companyId",
  as: "company",
});


// 4. Category <==> Job (One-to-Many)

CategoryModel.hasMany(JobModel, {
  foreignKey: "categoryId",
  as: "jobs",
  onDelete: "RESTRICT",
});

JobModel.belongsTo(CategoryModel, {
  foreignKey: "categoryId",
  as: "category",
});


// 5. Job <==> Application (One-to-Many)

JobModel.hasMany(ApplicationModel, {
  foreignKey: "jobId",
  as: "applications",
  onDelete: "RESTRICT",
});

ApplicationModel.belongsTo(JobModel, {
  foreignKey: "jobId",
  as: "job",
});


// 6. User <==> Application (One-to-Many)

UserModel.hasMany(ApplicationModel, {
  foreignKey: "applicantId",
  as: "applications",
  onDelete: "RESTRICT",
});

ApplicationModel.belongsTo(UserModel, {
  foreignKey: "applicantId",
  as: "applicant",
});


// 7. User <==> Job (Many-to-Many)
// Through SavedJob

UserModel.hasMany(SavedJobModel, {
  foreignKey: "userId",
  as: "savedJobs",
  onDelete: "CASCADE",
});

SavedJobModel.belongsTo(UserModel, {
  foreignKey: "userId",
  as: "user",
});

JobModel.hasMany(SavedJobModel, {
  foreignKey: "jobId",
  as: "savedByUsers",
  onDelete: "CASCADE",
});

SavedJobModel.belongsTo(JobModel, {
  foreignKey: "jobId",
  as: "job",
});

UserModel.belongsToMany(JobModel, {
  through: SavedJobModel,
  foreignKey: "userId",
  otherKey: "jobId",
  as: "savedJobsList",
  constraints: false,
});

JobModel.belongsToMany(UserModel, {
  through: SavedJobModel,
  foreignKey: "jobId",
  otherKey: "userId",
  as: "savedBy",
  constraints: false,
});


// 8. User <==> Notification (One-to-Many)

UserModel.hasMany(NotificationModel, {
  foreignKey: "userId",
  as: "notifications",
  onDelete: "CASCADE",
});

NotificationModel.belongsTo(UserModel, {
  foreignKey: "userId",
  as: "user",
});


// Export Models

export {
  UserModel,
  ProfileModel,
  CompanyModel,
  CompanyMemberModel,
  JobModel,
  CategoryModel,
  ApplicationModel,
  SavedJobModel,
  NotificationModel,
};