

import { DataTypes } from "sequelize";
import { dbConn } from "../dbConnection.js";
export const ApplicationModel = dbConn.define(
  "Application",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4
    },

    jobId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    applicantId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    resumeUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },

    coverLetter: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM(
        "PENDING",
        "REVIEWING",
        "SHORTLISTED",
        "INTERVIEW",
        "ACCEPTED",
        "REJECTED",
        "WITHDRAWN"
      ),
      allowNull: false,
      defaultValue: "PENDING",
    },

    appliedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["jobId", "applicantId"],
      },
    ],
  }
);



