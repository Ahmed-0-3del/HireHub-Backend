import express from 'express'
import { dbTest } from './DB/dbConnection.js'
import './DB/models/associations.js'
import { globalError } from './src/utils/globalError.js';
import authRoutes from './src/modules/auth/auth.routes.js';
import userRoutes from './src/modules/usrs/users.routes.js';
import profileRoutes from './src/modules/profiles/profiles.routes.js';
import companyRoutes from './src/modules/companies/companies.routes.js';
import categoryRoutes from './src/modules/category/category.routes.js';
import jobsRoutes from './src/modules/jobs/job.routes.js';
import applicationsRoutes from './src/modules/applications/applications.routes.js';
import notificationsRoutes from './src/modules/notifications/notification.routes.js';
import adminRoutes from './src/modules/admin/admin.routes.js';
import savedJobsRoutes from './src/modules/savedJobs/saved-jobs.routes.js';
dbTest();
const app = express()
app.use(express.json())




const port = 3000

app.use("/api/v1/auth",authRoutes)
app.use("/api/v1/users",userRoutes)
app.use("/api/v1/profile",profileRoutes)
app.use("/api/v1/companies",companyRoutes)
app.use("/api/v1/categories",categoryRoutes)
app.use("/api/v1/jobs", jobsRoutes)
app.use("/api/v1/applications",applicationsRoutes)
app.use("/api/v1/notifications",notificationsRoutes)
app.use("/api/v1/admin",adminRoutes)
app.use("/api/v1/saved-jobs",savedJobsRoutes)




app.use(globalError)
app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))