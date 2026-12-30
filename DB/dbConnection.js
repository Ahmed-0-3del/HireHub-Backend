import mysql2 from 'mysql2'
import { Sequelize }  from 'sequelize'
import 'dotenv/config'


export const dbConn = new Sequelize(
   process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port:3306,
    dialect: "mysql",
    dialectModule: mysql2,
    logging: false,
  }
)


export const dbTest = async ()=>{
    try {
         await dbConn.authenticate();
         console.log("Database connected successfully.")

          await dbConn.sync();
            console.log('Database synchronized successfully.');
    } catch (error) {
        console.log("Database connection failed:",error)
        throw error ;
    }
}
