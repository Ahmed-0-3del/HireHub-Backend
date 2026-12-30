
import { DataTypes } from "sequelize";
import { dbConn } from "../dbConnection.js";

export const SavedJobModel = dbConn.define(
  "SavedJob",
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

    jobId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

  },


  {
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["userId", "jobId"],
      },
    ],
  }
);


