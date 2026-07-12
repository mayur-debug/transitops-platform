# transitops-platform
# TransitOps - Frontend

A Smart Transport Operations Platform frontend developed using **HTML, CSS, and JavaScript**. This application allows fleet managers to manage vehicles, drivers, trips, maintenance, fuel expenses, and reports through a user-friendly dashboard.

---

## Features

- User Login
- Dashboard
- Vehicle Management
- Driver Management
- Trip Management
- Maintenance Management
- Fuel & Expense Management
- Reports & Analytics
- JWT Authentication
- Responsive UI
- REST API Integration

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API
- Chart.js
- Local Storage (JWT Authentication)

---

## Project Structure

```
TransitOps-Frontend/
│
├── assets/
│   ├── images/
│   └── icons/
│
├── css/
│   ├── style.css
│   ├── login.css
│   ├── dashboard.css
│   ├── vehicle.css
│   ├── driver.css
│   ├── trips.css
│   ├── maintenance.css
│   ├── fuel.css
│   ├── reports.css
│   └── responsive.css
│
├── js/
│   ├── api.js
│   ├── utils.js
│   ├── auth.js
│   ├── dashboard.js
│   ├── vehicles.js
│   ├── drivers.js
│   ├── trips.js
│   ├── maintenance.js
│   ├── fuel.js
│   └── reports.js
│
├── login.html
├── dashboard.html
├── vehicles.html
├── drivers.html
├── trips.html
├── maintenance.html
├── fuel.html
├── reports.html
├── settings.html
│
└── README.md
```

---

## API Base URL

```
http://localhost:5000/api
```

---

## API Endpoints

### Authentication

```
POST /api/auth/login
POST /api/auth/logout
```

### Dashboard

```
GET /api/dashboard
```

### Vehicles

```
GET /api/vehicles
GET /api/vehicles/:id
POST /api/vehicles
PUT /api/vehicles/:id
DELETE /api/vehicles/:id
```

### Drivers

```
GET /api/drivers
GET /api/drivers/:id
POST /api/drivers
PUT /api/drivers/:id
DELETE /api/drivers/:id
```

### Trips

```
GET /api/trips
GET /api/trips/:id
POST /api/trips
PUT /api/trips/:id
DELETE /api/trips/:id
```

### Maintenance

```
GET /api/maintenance
GET /api/maintenance/:id
POST /api/maintenance
PUT /api/maintenance/:id
DELETE /api/maintenance/:id
```

### Fuel

```
GET /api/fuel
GET /api/fuel/:id
POST /api/fuel
PUT /api/fuel/:id
DELETE /api/fuel/:id
```

### Reports

```
GET /api/reports
GET /api/reports/export
```

---

## How to Run

### Step 1

Clone the repository

```
git clone https://github.com/your-username/transitops.git
```

### Step 2

Open the project folder

### Step 3

Start the backend server.

Example:

```
http://localhost:5000
```

### Step 4

Open **login.html** in your browser.

Or run the project using **Live Server** in VS Code.

---

## Authentication

The application uses **JWT Authentication**.

After successful login:

- JWT Token is stored in Local Storage.
- Every API request sends the token in the Authorization header.

Example

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Main Modules

- Login
- Dashboard
- Vehicles
- Drivers
- Trips
- Maintenance
- Fuel
- Reports

---

## Team

### Member 1

Frontend UI (HTML & CSS)

### Member 2

Backend (Node.js + Express.js)

### Member 3

Database (MongoDB)

### Member 4

Frontend JavaScript & API Integration

- Fetch API
- DOM Manipulation
- Form Validation
- JWT Authentication
- Dynamic Tables
- Chart.js
- Testing

---

## Future Improvements

- Dark Mode
- Real-time Notifications
- PDF Report Export
- Excel Export
- Vehicle Tracking
- Google Maps Integration
- Responsive Mobile Dashboard

---

## Author

TransitOps Development Team