# EventHub — Event & Organization Management Platform

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js)
![Express](https://img.shields.io/badge/Express.js-API-000000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb)
![Status](https://img.shields.io/badge/Status-In%20Development-blue)

## Overview

EventHub is a full-stack MERN web application designed to simplify organization management, event planning, and participant registration. It brings organizers, teams, and individuals into a centralized workspace, reducing the need for separate tools and manual participant records.

The current prototype demonstrates the event lifecycle from creation to registration and participant listing.

## Features

### Current functionality

- User authentication and JWT-based protected routes
- Organization, Team, and Individual workspace selection
- Organization creation and dashboard navigation
- Organization member and invitation workflows
- Event creation, listing, and detailed information
- Event registration and registration status
- Participant counts and registered participant lists
- Dark-themed React interface with loading, error, and empty states

### In progress / pending verification

- Event editing and deletion
- Registration cancellation and count synchronization
- My Events dashboard
- Organization membership and role-based authorization
- Cross-account event visibility
- Complete member and invitation workflow testing

### Roadmap

- [ ] Complete team management and custom roles
- [ ] Budget and expense management
- [ ] Analytics dashboard and activity feed
- [ ] Organization settings
- [ ] Email and real-time notifications
- [ ] QR-based attendance, tickets, and certificates
- [ ] Razorpay payments and subscriptions
- [ ] Google and GitHub OAuth
- [ ] Google Maps integration
- [ ] AI-assisted event planning
- [ ] Automated tests and production deployment

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | React.js, Tailwind CSS, React Router |
| API client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Development tools | Git, GitHub, npm, Nodemon, Postman |

## System Architecture

```mermaid
flowchart LR
    U[User] --> F[React Frontend]
    F -->|HTTP / JSON| A[Express REST API]
    A --> M[JWT Middleware]
    M --> C[Controllers]
    C --> D[Mongoose Models]
    D --> DB[(MongoDB)]
```

## Project Structure

Representative structure based on the development work; actual filenames may differ in the latest repository.

```text
EventHub/
├── frontend/
│   └── src/
│       ├── pages/
│       │   ├── auth/
│       │   ├── organization/
│       │   ├── event/
│       │   └── individual/
│       ├── features/
│       │   └── events/
│       │       └── eventApi.js
│       ├── layouts/
│       ├── routes/
│       └── services/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── server.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm (use a version compatible with the project's package.json)
- MongoDB running locally or a MongoDB Atlas connection
- Git

### 1. Clone the repository

Replace the placeholder URL with your actual repository URL.

```bash
git clone https://github.com/YOUR_USERNAME/EventHub.git
cd EventHub
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory. Example configuration:

```dotenv
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/eventhub
JWT_ACCESS_SECRET=replace_with_a_long_random_secret
```

Check `config/db.js` and the authentication configuration for the exact environment variable names and any additional required secrets. Never commit `.env` or real credentials to GitHub.

```bash
npm run dev
```

### 3. Configure the frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed by the frontend development server (typically `http://localhost:5173` for Vite). Ensure the Axios API base URL in `src/services/api.js` points to the backend, including its actual API prefix.

## API Reference

The following paths are relative to the event router's mount point. Check `backend/app.js` for the complete URL prefix.

| Method | Route | Description |
| --- | --- | --- |
| POST | `/organization/:organizationId` | Create an event |
| GET | `/organization/:organizationId` | List organization events |
| GET | `/:eventId` | Retrieve event details |
| GET | `/:eventId/participants` | Retrieve registered participants |

Protected endpoints require an authorization header:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## Database Design

| Entity | Purpose |
| --- | --- |
| User | User identity and authentication |
| Organization | Organization information |
| OrganizationMember | Membership and role relationships |
| Event | Name, description, dates, location, organization, and creator |
| EventRegistration | Relationship between an event and a registered user |

## Application Workflow

1. Log in and select a workspace.
2. Open an organization dashboard.
3. Create an event with its details, dates, and location.
4. Open the event from the organization event list.
5. Register for the event.
6. View the registration status and participant list.

## Screenshots

Add your existing project screenshots to `docs/screenshots/` using the suggested filenames below, then uncomment the image references.

<!--
### Login
![Login](docs/screenshots/login.png)

### Workspace Selection
![Workspace](docs/screenshots/workspace.png)

### Organization Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### Create Event
![Create Event](docs/screenshots/create-event.png)

### Events List
![Events](docs/screenshots/events.png)

### Event Details
![Event Details](docs/screenshots/event-details.png)

### Registration
![Registration](docs/screenshots/registration.png)

### Participants
![Participants](docs/screenshots/participants.png)
-->

## Testing and Security

The prototype has demonstrated event creation, listing, successful registration, and participant listing through manual development testing. Before production deployment, verify:

- Invalid credentials and expired JWT handling
- Organization membership and resource-level permissions
- Event date validation and invalid identifiers
- Duplicate registration prevention, including concurrent requests
- Event updates, deletion, and registration cancellation
- Participant data privacy and access restrictions

Authentication alone does not establish organization-level authorization. This remains an important area for verification and improvement.

## Learning Outcomes

- Full-stack MERN development
- REST API design and frontend/backend integration
- MongoDB schema design and relationships
- JWT authentication and protected routes
- React state management and asynchronous requests
- Debugging, Git workflows, and technical documentation

## Contributing

If contributions are enabled by the repository owner, fork the repository, create a feature branch, commit your changes, and submit a pull request. Do not include credentials or private user data.

## Author

**Mayur** — Information Technology Engineering Student

- GitHub: [mayur-debug](https://github.com/mayur-debug)

## License

A license has not been specified. Check the repository's LICENSE file or contact the repository owner before redistributing the code.

---

EventHub is an ongoing academic and portfolio project. Advanced roadmap features are not yet represented as completed functionality.
