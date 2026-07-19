# 1. Startup CRM

<!-- 2. Project Logo -->
<div align="center">
  <img src="https://via.placeholder.com/150x150.png?text=Startup+CRM+Logo" alt="Startup CRM Logo" width="150" />
</div>

<!-- 3. Badges -->
<div align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-blue.svg" alt="Version" />
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License" />
  <img src="https://img.shields.io/badge/React-19.2-61DAFB.svg" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933.svg" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248.svg" alt="MongoDB" />
  <img src="https://img.shields.io/badge/TailwindCSS-v4-06B6D4.svg" alt="Tailwind CSS" />
</div>

---

## 4. Table of Contents
- [1. Startup CRM](#1-startup-crm)
- [5. Project Overview](#5-project-overview)
- [6. Problem Statement](#6-problem-statement)
- [7. Vision & Objectives](#7-vision--objectives)
- [8. Key Features](#8-key-features)
- [9. Target Users](#9-target-users)
- [10. Use Cases](#10-use-cases)
- [11. Business Value](#11-business-value)
- [12. Screenshots](#12-screenshots)
- [13. Complete System Architecture](#13-complete-system-architecture)
- [14. High-Level Architecture Overview](#14-high-level-architecture-overview)
- [15. Application Workflow](#15-application-workflow)
- [16. End-to-End User Flow](#16-end-to-end-user-flow)
- [17. Technology Stack](#17-technology-stack)
- [18. Project Folder Structure](#18-project-folder-structure)
- [19. Explanation of Every Major Folder](#19-explanation-of-every-major-folder)
- [20. Explanation of Every Important File](#20-explanation-of-every-important-file)
- [21. Frontend Architecture](#21-frontend-architecture)
- [22. Backend Architecture](#22-backend-architecture)
- [23. Database Architecture](#23-database-architecture)
- [24. API Overview](#24-api-overview)
- [25. Authentication & Authorization](#25-authentication--authorization)
- [26. State Management](#26-state-management)
- [27. Storage Strategy](#27-storage-strategy)
- [28. Third-Party Services & Integrations](#28-third-party-services--integrations)
- [29. AI/Automation Components](#29-aiautomation-components)
- [30. Development Prerequisites](#30-development-prerequisites)
- [31. Installation Guide](#31-installation-guide)
- [32. Environment Variables (.env) Documentation](#32-environment-variables-env-documentation)
- [33. Project Configuration](#33-project-configuration)
- [34. Running the Project (Development)](#34-running-the-project-development)
- [35. Running the Project (Production)](#35-running-the-project-production)
- [36. Build Process](#36-build-process)
- [37. Deployment Guide](#37-deployment-guide)
- [38. CI/CD Overview](#38-cicd-overview)
- [39. Testing Strategy](#39-testing-strategy)
- [40. Debugging Tips](#40-debugging-tips)
- [41. Logging & Monitoring](#41-logging--monitoring)
- [42. Security Considerations](#42-security-considerations)
- [43. Performance Optimizations](#43-performance-optimizations)
- [44. Coding Standards & Project Conventions](#44-coding-standards--project-conventions)
- [45. Versioning Strategy](#45-versioning-strategy)
- [46. Branching Strategy](#46-branching-strategy)
- [47. Contribution Guidelines](#47-contribution-guidelines)
- [48. Release Process](#48-release-process)
- [49. Known Limitations](#49-known-limitations)
- [50. Future Roadmap](#50-future-roadmap)
- [51. Frequently Asked Questions (FAQ)](#51-frequently-asked-questions-faq)
- [52. Troubleshooting Guide](#52-troubleshooting-guide)
- [53. Changelog](#53-changelog)
- [54. License](#54-license)
- [55. Credits & Acknowledgements](#55-credits--acknowledgements)
- [56. Contact Information](#56-contact-information)
- [57. Final Project Summary](#57-final-project-summary)

---

## 5. Project Overview
Startup CRM is a full-stack, production-ready Customer Relationship Management application tailored specifically for startups and growing businesses. Built on the MERN stack (MongoDB, Express, React, Node.js), it provides an intuitive interface for managing leads, visualizing sales funnels, tracking performance analytics, and managing customer data efficiently.

## 6. Problem Statement
Growing startups often struggle to manage leads across disparate platforms, spreadsheets, or overly complex enterprise CRMs. This lack of centralized data leads to lost sales opportunities, poor customer tracking, and a fragmented understanding of the sales pipeline. 

## 7. Vision & Objectives
To provide a fast, secure, and intuitive CRM system that allows startup teams to track their sales pipeline with zero friction. The objective is to keep the application lightweight, responsive, and highly secure while delivering enterprise-grade architecture.

## 8. Key Features
- **Secure Authentication:** JWT-based login/registration with robust session management and protected routing.
- **Lead Management:** Create, view, update, and manage leads in List and Grid views.
- **Advanced Dashboard:** High-level metrics showing Total Leads, Revenue, Conversion Rates, and active activities.
- **Visual Analytics:** Interactive charts powered by Recharts (Sales Funnel, Lead Sources).
- **Responsive Design:** A premium UI built with Tailwind CSS v4, featuring perfect responsiveness from mobile to desktop.
- **Dark Mode Support:** Seamless toggling between light and dark themes, persisting user preferences.
- **Robust Security:** Backend protected against XSS, NoSQL injection, and brute-force attacks via Helmet, Rate Limiting, and Mongo Sanitize.

## 9. Target Users
- Startup Founders & Co-founders tracking early-stage sales.
- Sales Representatives needing a fast pipeline overview.
- Marketing Teams analyzing lead sources and conversion rates.

## 10. Use Cases
- **Lead Tracking:** A sales rep adds a new prospective client, assigning them a status in the sales funnel.
- **Performance Review:** A founder opens the Analytics Dashboard to see the conversion rate for the current quarter.
- **Secure Access:** Team members log in securely to access proprietary lead data without risk of unauthorized access.

## 11. Business Value
Startup CRM reduces the time spent on manual data entry and provides immediate, actionable insights into the sales pipeline. It improves lead conversion rates by ensuring no prospective client falls through the cracks, directly driving revenue growth.

## 12. Screenshots
*(Placeholders for future implementation)*
- `[Login Screen]`
- `[Dashboard Analytics]`
- `[Leads List & Grid View]`

---

## 13. Complete System Architecture
The system follows a standard decoupled Client-Server architecture. The React frontend operates independently of the Node.js/Express backend, communicating exclusively via RESTful APIs.

## 14. High-Level Architecture Overview
```mermaid
graph TD
    Client[Web Browser / User] -->|HTTP/REST| Frontend[React + Vite Frontend]
    Frontend -->|Axios API Calls| Backend[Node.js + Express Backend]
    Backend -->|Mongoose| Database[(MongoDB Database)]
```

## 15. Application Workflow
1. User requests frontend URL; static files are served.
2. User authenticates via `/api/auth/login`.
3. Backend issues an HTTP JWT Token.
4. Frontend stores the token and includes it in the `Authorization` header for subsequent requests.
5. Frontend requests Lead data; Backend queries MongoDB and returns JSON.
6. Frontend updates Context state and renders the Dashboard/Leads UI.

## 16. End-to-End User Flow
- **Onboarding:** User lands on `/login` -> Clicks "Register" -> Fills form -> Redirected to `/` (Dashboard).
- **Daily Usage:** User views Dashboard metrics -> Navigates to `/leads` -> Toggles Grid/List view -> Interacts with lead data -> Logs out via Profile Dropdown.

## 17. Technology Stack
**Frontend:**
- React 19 (UI Library)
- Vite (Build Tool)
- Tailwind CSS v4 (Styling)
- React Router DOM (Routing)
- Axios (HTTP Client)
- Recharts (Data Visualization)
- Lucide React (Icons)
- React Hot Toast (Notifications)

**Backend:**
- Node.js & Express 5 (Server)
- MongoDB & Mongoose (Database & ORM)
- JSON Web Tokens (Auth)
- bcryptjs (Password Hashing)
- Helmet, CORS, express-rate-limit, express-mongo-sanitize (Security)

---

## 18. Project Folder Structure
```
startup-crm-project/
├── backend/
│   ├── config/          # Database and environment configurations
│   ├── controllers/     # Route logic (authController, leadController)
│   ├── middleware/      # Custom middleware (auth, error handling)
│   ├── models/          # Mongoose schemas (User, Lead)
│   ├── routes/          # Express route definitions
│   ├── .env             # Backend environment variables
│   ├── package.json     # Backend dependencies
│   └── server.js        # Main entry point for the backend
├── src/                 # Frontend React source code
│   ├── assets/          # Static assets (images, icons)
│   ├── components/      # Reusable UI components (Sidebar, Modals, Charts)
│   ├── context/         # React Context (Auth, Theme, Leads)
│   ├── hooks/           # Custom React hooks
│   ├── pages/           # Route-level components (Dashboard, Leads, Login)
│   ├── routes/          # Frontend routing configuration
│   ├── services/        # API integration logic (Axios calls)
│   ├── utils/           # Helper functions
│   ├── App.jsx          # Root component
│   ├── index.css        # Global styles & Tailwind config
│   └── main.jsx         # React DOM rendering entry point
├── .env                 # Frontend environment variables
├── package.json         # Frontend dependencies and scripts
└── vite.config.js       # Vite bundler configuration
```

## 19. Explanation of Every Major Folder
- `backend/controllers/`: Contains the core business logic. Separates route definition from logic execution.
- `backend/models/`: Defines the MongoDB schema structure and instance methods (e.g., password comparison).
- `src/components/`: Modular UI elements. Further divided into `common` (modals, buttons) and feature-specific folders (`analytics`, `leads`).
- `src/context/`: Global state management using React Context API to avoid prop drilling.
- `src/services/`: Abstracts all Axios HTTP requests into clean, reusable service functions.

## 20. Explanation of Every Important File
- `backend/server.js`: Bootstraps the Express application, configures global middleware, security headers, rate limiting, and mounts routes.
- `src/index.css`: Defines global CSS, Tailwind imports, and custom `@theme` overrides for the application's brand color system.
- `src/routes/index.jsx`: Centralized frontend routing managing `ProtectedRoute` and `PublicRoute` wrappers.
- `src/context/AuthContext.jsx`: Manages user authentication state, handles login/logout logic, and synchronizes JWT tokens.

---

## 21. Frontend Architecture
The frontend is a Single Page Application (SPA) structured around feature-based routing. It utilizes the React Context API for global state management (Theme, Auth, Leads) to ensure data flows predictably. The UI is built using a component-driven architecture, strictly typed via PropTypes (or implicit JS structures), styled exclusively with utility-first Tailwind CSS.

## 22. Backend Architecture
The backend follows a monolithic MVC-like pattern (without views). It is built on Express 5. Requests pass through a security pipeline (Helmet, CORS, Rate Limit, Mongo Sanitize) before hitting feature-specific routers, which delegate to controllers. Controllers interact with Mongoose models to perform CRUD operations on MongoDB.

## 23. Database Architecture
The application uses MongoDB as its primary data store. 
- **Users Collection:** Stores authenticated users, hashed passwords, and profile data.
- **Leads Collection:** Stores customer data, statuses (e.g., New, Contacted, Qualified), values, and timestamps. Linked to Users for data ownership.

## 24. API Overview
All endpoints are prefixed with `/api/`.
- **Auth:** `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/profile`
- **Leads:** `GET /api/leads`, `POST /api/leads`, `PUT /api/leads/:id`, `DELETE /api/leads/:id`

## 25. Authentication & Authorization
Authentication is handled via JWT (JSON Web Tokens). 
1. Upon successful login/registration, the server returns a JWT.
2. The client stores the token in `localStorage` and injects it into the `Authorization: Bearer <token>` header for all subsequent API requests.
3. The backend `auth` middleware verifies the token signature and expiration before granting access to protected routes.

## 26. State Management
State is managed natively using React Context API and standard hooks (`useState`, `useReducer`). 
- `AuthContext`: Tracks user session.
- `ThemeContext`: Tracks dark/light mode preference.
- `LeadContext`: Tracks CRM data and caches it to prevent redundant network requests.

## 27. Storage Strategy
- **Client:** `localStorage` for JWT tokens and UI preferences (Theme).
- **Server:** MongoDB Atlas for all persistent relational and document data.

## 28. Third-Party Services & Integrations
- **MongoDB Atlas:** Managed cloud database service.
- *(Future integrations may include SendGrid for emails or Stripe for payments)*.

## 29. AI/Automation Components
*(Not currently applicable to this release)*.

---

## 30. Development Prerequisites
- **Node.js**: v18.x or higher
- **npm**: v9.x or higher
- **MongoDB**: Local instance or MongoDB Atlas cluster URI

## 31. Installation Guide
1. Clone the repository: `git clone <repository_url>`
2. Navigate to project root: `cd startup-crm-project`
3. Install frontend dependencies: `npm install`
4. Navigate to backend: `cd backend`
5. Install backend dependencies: `npm install`

## 32. Environment Variables (".env") Documentation

**Frontend (`/.env`):**
```env
VITE_API_URL=http://localhost:5001  # URL of the backend API
```

**Backend (`/backend/.env`):**
```env
PORT=5001                           # Backend server port
MONGODB_URI=mongodb+srv://...       # MongoDB connection string
JWT_SECRET=your_super_secret_key    # Secure random string for JWT signing
JWT_EXPIRES_IN=7d                   # Token validity duration
NODE_ENV=development                # 'development' or 'production'
FRONTEND_URL=http://localhost:5173  # CORS allowed origin
```

## 33. Project Configuration
- **Vite:** Configured via `vite.config.js` for fast HMR and React compilation.
- **Tailwind:** Configured via CSS `@theme` directive in `src/index.css` (Tailwind v4 architecture).
- **ESLint:** Configured via `eslint.config.js` for strict React linting rules.

## 34. Running the Project (Development)
You will need two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
# Server will start on http://localhost:5001 with Nodemon
```

**Terminal 2 (Frontend):**
```bash
# In the root directory
npm run dev
# Vite will start the frontend on http://localhost:5173
```

## 35. Running the Project (Production)
1. Build the frontend: `npm run build` (outputs to `/dist`).
2. Set `NODE_ENV=production` in the backend `.env`.
3. In a production environment, serve the `/dist` folder statically via Express or a CDN, and run the backend using `npm start` or PM2.

## 36. Build Process
The frontend build is executed via Vite (`vite build`). It bundles React, resolves Tailwind CSS utility classes, optimizes assets, and minifies output for deployment.

## 37. Deployment Guide
- **Frontend:** Can be deployed seamlessly to Vercel, Netlify, or AWS S3. A `vercel.json` file is included for quick Vercel deployments.
- **Backend:** Can be deployed to Render, Heroku, AWS EC2, or DigitalOcean Droplets. Ensure environment variables are securely added to the hosting provider.

## 38. CI/CD Overview
*(Currently handled manually. Future implementations should utilize GitHub Actions for automated linting, building, and deployment.)*

## 39. Testing Strategy
*(Currently pending implementation)*
Future strategy includes:
- **Unit Testing:** Jest and React Testing Library for frontend components.
- **API Testing:** Supertest and Mocha/Chai for backend routes.

## 40. Debugging Tips
- If the frontend cannot reach the backend, verify `VITE_API_URL` and CORS configurations.
- Use React Developer Tools for Context debugging.
- Backend errors are caught by `errorHandler.js` and logged to the console in development mode.

## 41. Logging & Monitoring
- Development: `morgan('dev')` provides concise colored HTTP request logging.
- Production: `morgan('combined')` provides standard Apache combined log output.

## 42. Security Considerations
- **Password Security:** Hashed via `bcryptjs` with auto-salting.
- **XSS Protection:** Handled natively by React's DOM escaping and `helmet` headers.
- **NoSQL Injection:** Blocked via `express-mongo-sanitize`.
- **Brute Force:** Blocked via `express-rate-limit` on the `/api/auth` routes.

## 43. Performance Optimizations
- Components are strictly lazy-loaded via `React.lazy` and `Suspense` in the routing layer (`src/routes/index.jsx`).
- State is decoupled into focused Contexts to prevent unnecessary global re-renders.

## 44. Coding Standards & Project Conventions
- **Formatting:** ESLint strictly enforced.
- **Components:** Functional components using React Hooks exclusively. No class components.
- **Styling:** Utility-first Tailwind CSS. Custom CSS is prohibited unless overriding global theme tokens.

## 45. Versioning Strategy
Semantic Versioning (SemVer) is used: `MAJOR.MINOR.PATCH`.

## 46. Branching Strategy
Standard GitFlow:
- `main`: Production-ready code.
- `develop`: Staging and active integration.
- `feature/*`: New features.
- `hotfix/*`: Production bug fixes.

## 47. Contribution Guidelines
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 48. Release Process
Releases are tagged on the `main` branch corresponding to the SemVer version in `package.json`.

## 49. Known Limitations
- Session handling is currently entirely client-side `localStorage`. Future updates will migrate to `httpOnly` secure cookies.
- Real-time lead updates (WebSockets) are not yet implemented.

## 50. Future Roadmap
- Implementation of real-time notifications via Socket.io.
- Integration of a Kanban board view for lead management.
- Email integration (SendGrid/Mailgun) for direct client communication.
- Migration to TypeScript for enhanced type safety.

## 51. Frequently Asked Questions (FAQ)
**Q: Can I use this for a large enterprise?**  
A: Startup CRM is designed for small to medium teams. While the architecture scales, the current feature set is optimized for startups.

**Q: Why Tailwind v4?**  
A: Tailwind v4 offers a zero-config, CSS-first architecture (`@theme`) that dramatically speeds up the build process and simplifies theme overriding.

## 52. Troubleshooting Guide
- **MongoDB Connection Error:** Ensure your IP is whitelisted in MongoDB Atlas.
- **CORS Error:** Verify that `FRONTEND_URL` in the backend `.env` matches your Vite development server URL exactly (no trailing slash).

## 53. Changelog
*See [CHANGELOG.md](CHANGELOG.md) for a complete history of changes.*

## 54. License
Distributed under the MIT License.

## 55. Credits & Acknowledgements
- React Community
- Tailwind Labs
- MongoDB

## 56. Contact Information
Project maintainer: Pramod Bandi

## 57. Final Project Summary
Startup CRM represents a robust, scalable, and secure foundation for customer relationship management. By adhering to modern architecture patterns, stringent security protocols, and a decoupled MERN stack methodology, it ensures developers can easily extend its capabilities while providing end-users with a premium, lightning-fast experience.
