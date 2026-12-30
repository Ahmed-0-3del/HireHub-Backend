# HireHub – Job Portal Backend

HireHub is a Job Portal Backend REST API built with **Node.js**, **Express.js**, and **MySQL**.

The platform connects job seekers with recruiters and companies, allowing users to explore job opportunities, manage professional profiles, apply for jobs, and track their applications.

HireHub also provides company management, notifications, and an administrative dashboard for managing platform activities.

---

## Features

### Authentication & Authorization
- User registration and login.
- JWT-based authentication.
- Role-based authorization.
- Email verification.
- Forgot password functionality.
- Password reset.
- Account activation and deactivation.

### User Profiles
- Create and manage user profiles.
- Update personal and professional information.
- Upload and manage resumes.
- Manage professional skills.
- Store social and portfolio links.

### Company Management
- Create and manage companies.
- Support multiple members for each company.
- Manage company member roles.
- Company verification.
- View and update company information.

### Job Management
- Create, update, and delete job opportunities.
- Publish and close job posts.
- Search and filter available jobs.
- Support different employment types.
- Support different workplace types.
- Manage job categories.
- Set application deadlines.
- Manage job status.

### Job Applications
- Apply for job opportunities.
- View personal applications.
- Track application status.
- Manage applications received by companies.
- Prevent duplicate applications.

### Saved Jobs
- Save job opportunities.
- View saved jobs.
- Remove jobs from the saved list.

### Notifications
- Receive notifications for important activities.
- Mark individual notifications as read.
- Mark all notifications as read.
- Delete notifications.

### Admin Dashboard
- View platform statistics.
- Manage users.
- Activate and deactivate user accounts.
- Manage companies.
- Verify and unverify companies.
- Manage job posts.
- View job and application statistics.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js 5 | Backend framework |
| MySQL | Relational database |
| Sequelize | Object Relational Mapping (ORM) |
| MySQL2 | MySQL database driver |
| Zod | Request validation |
| JSON Web Token (JWT) | Authentication |
| Bcrypt | Password hashing |
| Cloudinary | File and resume storage |
| Multer | File upload handling |
| Nodemailer | Sending emails |
| Helmet | HTTP security headers |
| CORS | Cross-Origin Resource Sharing |
| Express Rate Limit | API rate limiting |
| Cookie Parser | Cookie parsing |
| Slugify | Generating URL-friendly slugs |
| Dotenv | Environment variables |

---

## Project Structure

The project is organized into modules to keep the codebase maintainable and easy to understand.

Main modules include:

- Authentication
- Users
- Profiles
- Companies
- Categories
- Jobs
- Applications
- Saved Jobs
- Notifications
- Admin

The project also includes shared database models, middlewares, and utility functions.

---

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- MySQL Server

### 1. Clone the Repository

```bash
git clone https://github.com/Ahmed-0-3del/HireHub-Backend.git
```

### 2. Navigate to the Project Directory

```bash
cd HireHub
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the required environment variables for:

- Server configuration.
- Database connection.
- JWT authentication.
- Email service.
- Cloudinary configuration.
- Any other external services used by the application.

Use `.env.example` as a reference if available.

**Important:** Never upload your `.env` file or expose passwords, secret keys, or database credentials on GitHub.

### 5. Configure the Database

Create a MySQL database and configure its connection credentials in your `.env` file.

The project uses Sequelize to establish the database connection and manage database models and relationships.

### 6. Run the Application

Start the application using:

```bash
npm start
```

The application runs using `app.js` as its entry point.

---

## API Testing

The API endpoints can be tested using [Postman](https://documenter.getpostman.com/view/38647300/2sBYPzXBcV).

Protected endpoints require a valid JWT access token.

Include the following header in authenticated requests:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

---

## Security

The project includes several security mechanisms:

- Password hashing using Bcrypt.
- JWT-based authentication.
- Role-based access control.
- Request validation using Zod.
- HTTP security headers using Helmet.
- API rate limiting.
- Environment variables for sensitive configuration.
- Protected routes using authentication middleware.

---

## Database Models

The application uses Sequelize models to represent the main entities:

- User
- Profile
- Company
- CompanyMember
- Category
- Job
- Application
- SavedJob
- Notification

These models are connected through relationships to maintain data consistency.

---

## Future Improvements

- Automated unit and integration testing.
- API documentation using Swagger.
- Additional analytics and reporting.
- Further performance optimization.

---

## Author

**HireHub – Job Portal Backend**

Developed using Node.js, Express.js, MySQL, and Sequelize.

