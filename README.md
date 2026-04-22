# Backend Developer Intern Project

A scalable REST API with Authentication & Role-Based Access, and a premium React.js frontend dashboard.

## Overview
This project contains:
1. **Backend:** Node.js, Express, Sequelize (SQLite for zero-config run), JWT, Swagger.
2. **Frontend:** React, Vite, React Router, custom Vanilla CSS with Premium Glassmorphism styling.

## Setting Up and Running

### 1. Run Backend Server
```bash
cd backend
npm install
npm install --save-dev nodemon
node server.js
```
*API will run on `http://localhost:5000`*
*Swagger API Documentation maps to `http://localhost:5000/api-docs`*

### 2. Run Frontend App
```bash
cd frontend
npm install
npm run dev
```
*App will run on `http://localhost:5173`*

## Features Implemented
- **User Authentication:** Registration and Login APIs with password hashing (bcrypt) and JWT.
- **RBAC:** Differentiated User vs Admin roles. Admins can view all users' tasks.
- **CRUD Operations:** Complete REST APIs for "Task" management.
- **API Documentation:** Swagger integration ready for use.
- **Premium Frontend:** Fully responsive, vibrant styling following UI best practices.

## Scalability Note
Please see `SCALABILITY.md` for architectural recommendations regarding scaling this API for a high-traffic production environment.
