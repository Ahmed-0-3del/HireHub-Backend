
import { DataTypes } from 'sequelize'
import { dbConn } from '../dbConnection.js'

export const UserModel = dbConn.define(
    "User",
    {
        id:{
            type: DataTypes.UUID,
            primaryKey : true ,
            defaultValue : DataTypes.UUIDV4
        },

        name:{
            type : DataTypes.STRING(100),
            allowNull : false ,
        },

        email : {
            type : DataTypes.STRING(150),
            allowNull : false ,
            unique : true ,
        },

        password : {
            type : DataTypes.STRING(255),
            allowNull : false 
        },

        role : {
            type : DataTypes.ENUM("JOB_SEEKER", "RECRUITER", "ADMIN"),
            allowNull : false ,
            defaultValue : "JOB_SEEKER"
        },

        isActive : {
            type : DataTypes.BOOLEAN,
            allowNull : false , 
            defaultValue : true ,
        },

        isVerified: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },

        verificationCodeHash: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },

        verificationCodeExpiresAt: {
            type: DataTypes.DATE,
            allowNull: true,
        },

        changePasswordAt: {
            type: DataTypes.DATE,
            allowNull: true,
        },

        resetPasswordCodeHash: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },

        resetPasswordCodeExpiresAt: {
            type: DataTypes.DATE,
            allowNull: true,
        },
    },
    {
        timestamps : true ,
    }
)




