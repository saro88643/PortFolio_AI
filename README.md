# ProFolio AI – AI-Powered Professional Portfolio Builder & Editor

ProFolio AI is a modern SaaS platform that enables developers, students, freelancers, and professionals to build, customize, audit, and publish career-oriented portfolios powered by artificial intelligence.

---

## 1. Product Vision & Key Features

- **Master Profile Management**: Maintain a central record of experience, projects, skills, education, and certifications.
- **AI Resume PDF Parsing**: Upload resumes and automatically extract structured JSON profile data via Google Gemini AI.
- **Multi-Role Portfolio Generation**: Generate multiple tailored portfolios for target job roles (e.g., Senior Fullstack Engineer vs. AI Lead).
- **Visual Drag-and-Drop Editor**: Real-time canvas powered by `dnd-kit`, Zustand undo/redo, theme inspector, and debounced autosave.
- **GitHub Integration**: Connect GitHub via OAuth to import public repositories directly into portfolio projects.
- **AI Copy Generator & Auditor**: Generate action-verb bullets and run automated portfolio quality scoring.
- **Job Description Matcher**: Compare portfolios against job listings to highlight matching skills and missing keywords.
- **Portfolio Analytics & Publishing**: Publish custom subdomains/slugs and track visitor page views and clicks.

---

## 2. Technology Stack

### Frontend (`/client`)
- **Framework**: React.js 18 + Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Drag-and-Drop**: `@dnd-kit/core` & `@dnd-kit/sortable`
- **Charts**: Recharts

### Backend (`/server`)
- **Runtime**: Node.js (v18+) & Express.js
- **Database**: MongoDB & Mongoose ODM
- **Authentication**: JWT (Access & Refresh tokens), bcryptjs
- **Security**: Helmet, CORS, Express Rate Limit
- **Validation**: Zod
- **External APIs**: Google Gemini AI API, Cloudinary SDK, GitHub REST API, pdf-parse

---

## 3. Project Architecture & Directory Structure

profolio-ai/
├── client/                     # Frontend SPA (Vite + React)
│   ├── src/
│   │   ├── app/                # App router and top-level providers
│   │   ├── components/         # Reusable design system UI components
│   │   ├── features/           # Independent feature modules (auth, editor, AI, etc.)
│   │   ├── services/           # Axios instance with refresh token interceptors
│   │   ├── store/              # Zustand state stores
│   │   └── styles/             # Global Tailwind directives
│   ├── .env.example
│   └── vite.config.js
├── server/                     # Backend API Monolith (Node.js + Express)
│   ├── src/
│   │   ├── config/             # DB connection, Zod env validator, constants
│   │   ├── middleware/         # Auth verification, error handling, rate limiters
│   │   ├── modules/            # Domain modules (auth, portfolios, resumes, etc.)
│   │   ├── services/           # External service SDK adapters
│   │   └── app.js              # Express app initialization
│   ├── server.js               # Entry point and server lifecycle manager
│   ├── tests/                  # Jest & Supertest integration tests
│   └── .env.example
├── docs/                       # Architectural specs and documentation
├── scripts/                    # Dev automation and database seeders
├── package.json                # Monorepo command runner
└── .gitignore

---

## 4. Installation & Getting Started

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0
- MongoDB instance (local or MongoDB Atlas)

### Step 1: Install Dependencies
# Install root dependencies and prefix-installs server & client
npm run install:all

### Step 2: Configure Environment Variables
Copy `.env.example` to `.env` in both `server/` and `client/`:

cd server && cp .env.example .env
cd ../client && cp .env.example .env

### Step 3: Run Development Servers

#### Option A: Running Both Servers Concurrently
# Terminal 1: Run Backend API (Port 5000)
npm run dev:server

# Terminal 2: Run Frontend Client (Port 5173)
npm run dev:client

#### Option B: Access Application
- **Frontend App**: [http://localhost:5173](http://localhost:5173)
- **Backend API Health Check**: [http://localhost:5000/api/v1/health](http://localhost:5000/api/v1/health)

---

## 5. Development Status

- [x] **Day 01 - Foundation & Project Setup** (React Vite frontend, Express backend, modular monorepo structure, environment validator, health check API, Git/GitHub integration).
- [ ] **Phase 2 - Authentication & User Management** (JWT tokens, Register, Login, Refresh token rotation, Auth middleware).
- [ ] **Phase 3 - Master Profile & Resume AI Extractor** (Mongoose profile schema, PDF parser, Gemini extraction).
- [ ] **Phase 4 - Portfolio & Template Engine** (Portfolio JSON schema, section CRUD, template system).
- [ ] **Phase 5 - Visual Drag-and-Drop Editor** (Canvas, `dnd-kit` manager, undo/redo, debounced autosave).

---

## 6. License
MIT License. Developed for ProFolio AI.
