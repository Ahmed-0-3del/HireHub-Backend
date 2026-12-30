
import { DataTypes } from "sequelize";
import { dbConn } from "../dbConnection.js";


export const CompanyMemberModel = dbConn.define(
  "CompanyMember",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4
    },

    companyId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    memberRole: {
      type: DataTypes.ENUM(
        "OWNER",
        "ADMIN",
        "RECRUITER"
      ),
      allowNull: false,
      defaultValue: "RECRUITER",
    },
  },

  {

    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["companyId", "userId"],
      },
    ],
  }
);



