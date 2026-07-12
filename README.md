# 🚍 TransitOps - Smart Transport Operations Platform

A web-based Transport Management System developed using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

The system helps transport companies efficiently manage vehicles, drivers, trips, maintenance, fuel expenses, and reports through an easy-to-use dashboard.

---

# 📌 Project Overview

TransitOps is designed to simplify fleet management by providing a centralized platform to monitor transport operations.

The system includes:

- Vehicle Management
- Driver Management
- Trip Management
- Maintenance Management
- Fuel & Expense Management
- Dashboard Analytics
- Reports
- User Authentication

---

# ✨ Features

## Authentication

- User Login
- JWT Authentication
- Secure Logout

## Dashboard

- Total Vehicles
- Total Drivers
- Running Trips
- Revenue
- Expense Summary
- Recent Trips

## Vehicle Management

- Add Vehicle
- Update Vehicle
- Delete Vehicle
- Search Vehicles
- Filter by Status

## Driver Management

- Add Driver
- Edit Driver
- Delete Driver
- Driver Availability

## Trip Management

- Create Trip
- Assign Driver
- Assign Vehicle
- Update Trip Status
- Delete Trip

## Maintenance

- Service Records
- Vehicle Maintenance History
- Maintenance Cost Tracking

## Fuel Management

- Fuel Entry
- Fuel Cost
- Other Expenses
- Total Expense Calculation

## Reports

- Revenue Report
- Expense Report
- Vehicle Statistics
- Monthly Fuel Expenses
- Download CSV Report

---

# 🛠 Technologies Used

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API
- Chart.js

## Backend

- Node.js
- Express.js
- JWT
- bcrypt

## Database

- MongoDB
- Mongoose

---

# 📁 Project Structure

```
TransitOps/

│

├── frontend/

│   ├── css/

│   ├── js/

│   ├── assets/

│   ├── login.html

│   ├── dashboard.html

│   ├── vehicles.html

│   ├── drivers.html

│   ├── trips.html

│   ├── maintenance.html

│   ├── fuel.html

│   ├── reports.html

│   └── settings.html

│

├── backend/

│   ├── controllers/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   ├── config/

│   ├── utils/

│   ├── app.js

│   └── server.js

│

├── README.md

└── package.json
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/your-username/TransitOps.git
```

---

## Frontend

Open the frontend folder.

Run using Live Server.

---

## Backend

Install dependencies

```bash
npm install
```

Start server

```bash
npm start
```

or

```bash
npm run dev
```

---

# Database

Start MongoDB

```
mongodb://localhost:27017/transitops
```

or use MongoDB Atlas.

---

# 🔐 Authentication

The application uses JWT authentication.

Workflow

```
User Login
      │
      ▼
JWT Generated
      │
      ▼
Stored in Local Storage
      │
      ▼
Sent with Every API Request
```

---

# REST APIs

## Authentication

```
POST /api/auth/login
POST /api/auth/register
```

## Dashboard

```
GET /api/dashboard
```

## Vehicles

```
GET /api/vehicles
POST /api/vehicles
PUT /api/vehicles/:id
DELETE /api/vehicles/:id
```

## Drivers

```
GET /api/drivers
POST /api/drivers
PUT /api/drivers/:id
DELETE /api/drivers/:id
```

## Trips

```
GET /api/trips
POST /api/trips
PUT /api/trips/:id
DELETE /api/trips/:id
```

## Maintenance

```
GET /api/maintenance
POST /api/maintenance
PUT /api/maintenance/:id
DELETE /api/maintenance/:id
```

## Fuel

```
GET /api/fuel
POST /api/fuel
PUT /api/fuel/:id
DELETE /api/fuel/:id
```

## Reports

```
GET /api/reports
GET /api/reports/export
```

---

# Team Members

| Member | Responsibility |
|----------|----------------|
| Member 1 | HTML & CSS (UI Design) |
| Member 2 | Backend (Node.js, Express.js, APIs, JWT) |
| Member 3 | Database (MongoDB, Mongoose) |
| Member 4 | JavaScript, API Integration, DOM Manipulation, Charts |

---

# Future Enhancements

- Live GPS Tracking
- Google Maps Integration
- Email Notifications
- SMS Notifications
- Driver Mobile App
- Fuel Prediction
- AI-Based Route Optimization
- PDF Report Generation
- Dark Mode
- Role-Based Dashboard

---

# Learning Outcomes

This project demonstrates practical knowledge of:

- Frontend Development
- Backend Development
- REST APIs
- JWT Authentication
- MongoDB
- CRUD Operations
- DOM Manipulation
- Fetch API
- Chart.js
- Team Collaboration
- Git & GitHub

---

# License

This project is developed for educational purposes as part of a college academic project.

---

# Developed By

**Team TransitOps**

Department of Information Technology

2026