
import { DataTypes } from "sequelize";
import { dbConn } from "../dbConnection.js";

export const JobModel = dbConn.define(
    "Job",
    {
       
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },

    companyId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    categoryId: {
       type: DataTypes.UUID,
       allowNull: false,
    },

    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    requirements: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    responsibilities: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    location: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },

    employmentType: {
      type: DataTypes.ENUM(
        "FULL_TIME",
        "PART_TIME",
        "CONTRACT",
        "INTERNSHIP",
        "FREELANCE"
      ),
      allowNull: false,
    },

    workplaceType: {
      type: DataTypes.ENUM(
        "ONSITE",
        "REMOTE",
        "HYBRID"
      ),
      allowNull: false,
    },

    experienceLevel: {
      type: DataTypes.ENUM(
        "ENTRY_LEVEL",
        "JUNIOR",
        "MID_LEVEL",
        "SENIOR",
        "LEAD"
      ),
      allowNull: false,
    },

    minSalary: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
    },

    maxSalary: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
    },

    salaryCurrency: {
      type: DataTypes.STRING(3),
      allowNull: false,
      defaultValue: "EGP",
    },

    vacancies: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },

    applicationDeadline: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM(
        "DRAFT",
        "PUBLISHED",
        "CLOSED",
        "CANCELLED"
      ),
      allowNull: false,
      defaultValue: "DRAFT",
    },

    skills: {
        type: DataTypes.JSON,
        allowNull: false,
        defaultValue: [],
    },


    },

    {
        timestamps : true ,
    }
)