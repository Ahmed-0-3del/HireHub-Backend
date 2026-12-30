
import { DataTypes }  from 'sequelize'
import { dbConn } from '../dbConnection.js'

export const ProfileModel = dbConn.define(
    "Profile" ,
    {
        id:{
            type : DataTypes.UUID,
            primaryKey : true , 
            defaultValue : DataTypes.UUIDV4
        },

        userId:{
            type : DataTypes.UUID,
            allowNull:false,
            unique : true
        },

        headline: {
            type: DataTypes.STRING(150),
            allowNull: true,
        },

        bio: {
            type: DataTypes.TEXT,
            allowNull: true,
        },

        phone: {
            type: DataTypes.STRING(20),
            allowNull: true,
        },

        location: {
            type: DataTypes.STRING(150),
            allowNull: true,
        },

        resumeUrl: {
            type: DataTypes.STRING(500),
            allowNull: true,
        },

        linkedinUrl: {
            type: DataTypes.STRING(500),
            allowNull: true,
        },

        portfolioUrl: {
            type: DataTypes.STRING(500),
            allowNull: true,
        },

        resumePublicId: {
            type: DataTypes.STRING(255),
            allowNull: true
        },

        skills: {
            type: DataTypes.JSON,
            allowNull: false,
            defaultValue: [],
        },


    },
    {timestamps : true }
)
