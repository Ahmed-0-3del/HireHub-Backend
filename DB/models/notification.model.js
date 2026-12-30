
import { DataTypes } from "sequelize";
import { dbConn } from "../dbConnection.js";


export const NotificationModel = dbConn.define(
  "Notification",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4
    },

    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    type: {
      type: DataTypes.ENUM(
        "APPLICATION_RECEIVED",
        "APPLICATION_STATUS_UPDATED",
        "NEW_JOB",
        "COMPANY_VERIFIED",
        "SYSTEM"
      ),
      allowNull: false,
    },

    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    link: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },

    isRead: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    readAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },

  {
    timestamps: true,
  }
);

