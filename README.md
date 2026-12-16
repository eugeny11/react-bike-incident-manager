# Bike Theft Incident Manager

A React-based incident management application for a fictional bicycle rental service.

Originally developed in 2024 as an educational project and modernized in 2026 for the Nemeton Web Portals engineering portfolio.

**Live Demo:** [Open Bike Theft Incident Manager](https://react-bike-incident-manager.vercel.app/)

## Preview

![Bike Theft Incident Manager](./dashboard.png)

## Features

- Public bicycle incident reporting.
- Incident management with CRUD operations.
- Role-based navigation and route protection.
- Employee management and approval.
- Assignment of responsible employees.
- Incident status tracking.
- Required resolution for completed incidents.
- Search and status filtering.
- Dynamic dashboard statistics.
- Asynchronous mock API.
- Browser-based data persistence.
- Responsive interface.

## Technology Stack

- React 19
- React Router
- Context API
- JavaScript (ES6+)
- React Hooks
- Vite
- CSS3
- localStorage and sessionStorage APIs

## User Roles

| Role | Permissions |
| --- | --- |
| Guest | Submit incident reports |
| Officer | View, create and update incidents |
| Administrator | Manage incidents, employees and employee approval |

## Business Rules

- Only approved employees can access the internal workspace.
- Only approved employees can be assigned to incidents.
- Completed incidents require a final resolution.
- Employees with assigned incidents cannot be removed or have their approval revoked.
- Administrator records cannot be deleted.
- Incident identifiers and creation timestamps are preserved during updates.

## Architecture

The application separates its presentation layer, shared application state and data access logic.

- React components provide the user interface.
- Context API manages the current session and shared application data.
- React Router handles public, employee and administrative routes.
- A mock API simulates asynchronous data operations and applies business rules.
- Browser storage preserves demonstration records between page reloads.

## Project Structure

```text
src/
├── components/
│   ├── Header/
│   ├── Main/
│   ├── SignIn/
│   ├── Report/
│   ├── Bikes/
│   ├── Detail/
│   ├── Officers/
│   ├── OfficersList/
│   └── DetailOfficer/
├── data/
│   ├── AppContext.jsx
│   ├── demoData.js
│   └── mockApi.js
├── App.jsx
├── main.jsx
└── index.css
```

## Local Installation

```bash
git clone https://github.com/eugeny11/react-bike-incident-manager.git
cd react-bike-incident-manager
npm ci
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Production files are generated in the `dist` directory.

## Demonstration Mode

Select any approved demonstration account on the sign-in page to explore its available functionality.

All initial employee and incident records are fictional.

The application does not communicate with external services or submit real theft reports.

## Limitations

This is a standalone frontend demonstration, not a production incident management system.

Authentication, authorization and data validation are simulated on the client side. A production implementation would require a trusted backend, server-side access enforcement and a database.

## Portfolio Context

The original course project was refactored to remove its dependency on a legacy educational backend and demonstrate practical business logic, reusable components, role-based workflows and asynchronous data management.

## Author

Eugeny Yakovlev — Nemeton Web Portals
