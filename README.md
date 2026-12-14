FutureCRM – Client Lead Management System

About the Project

FutureCRM is a web-based Client Lead Management System (CRM) developed as part of my Full Stack Web Development Internship.

The application helps administrators manage potential clients, track lead progress and monitor follow-up activities through a central dashboard.
## Live Demo

Access the deployed FutureCRM application here:

[FutureCRM Live Application](https://futurecrm.onrender.com)
Features

- Secure admin login and authentication.
- Add, view, edit and delete leads.
- Search leads by their information.
- Filter leads by status.
- Track lead statuses: New, Contacted, Interested, Converted and Lost.
- Add notes and follow-up dates.
- Identify overdue and upcoming follow-ups.
- Dashboard statistics and conversion rate.
- Logout functionality.

Technologies Used

Frontend

- HTML5
- CSS3
- JavaScript

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs

Project Structure

FUTURE_FS_02/
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── createAdmin.js
│   └── server.js
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── login.html
│   └── login.js
├── .env
├── .gitignore
├── package.json
└── package-lock.json

Installation and Setup

1. Clone the repository.
2. Open the project folder in VS Code.
3. Install dependencies:

npm install

4. Create a ".env" file in the project root and configure:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_admin_password

5. Create the admin account:

node backend/createAdmin.js

6. Start the backend:

node backend/server.js

7. Open "frontend/login.html" using Live Server.
8. Log in with your configured admin credentials.

Security

- Passwords are hashed using bcryptjs.
- Admin authentication uses JSON Web Tokens.
- Lead management API routes are protected.
- Environment variables are excluded from GitHub using ".gitignore".

Developer

Developed as part of the Future Interns Full Stack Web Development Internship.

Project: FUTURE_FS_02 – Client Lead Management System