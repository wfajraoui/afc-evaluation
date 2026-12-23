# AFC Pulse

[Guide utilisateur en français](packages/frontend/public/guide.html) · [Tests fonctionnels et de non-régression](tests/README.md)

A comprehensive fighter evaluation and management system built with NestJS and React. This application allows for the management of fighters, evaluations, grades, weight categories, and competitor types in martial arts competitions.

## Features

- 🥊 **Fighter Management**: Complete CRUD operations for fighter profiles
- 📊 **Evaluation System**: Track and manage fighter evaluations
- 🏆 **Grade System**: Manage skill levels from beginner to elite/pro
- ⚖️ **Weight Categories**: Full UFC-style weight class management
- 🎯 **Competitor Types**: Amateur and professional fighter categorization
- 🔍 **Search & Pagination**: Advanced search and pagination capabilities
- 📸 **Image Upload**: Fighter photo management with file uploads
- 🌐 **Modern UI**: Responsive interface built with Ant Design

## Tech Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **MongoDB** - Document database with Mongoose ODM
- **TypeScript** - Type-safe development
- **Clean Architecture** - Domain-driven design patterns
- **Multer** - File upload handling

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Ant Design** - Professional UI components
- **React Query** - Server state management
- **TypeScript** - Type-safe development
- **React Router** - Client-side routing

### Shared
- **TypeScript** - Shared types and interfaces
- **Monorepo** - PNPM workspace setup

## Project Structure

```
afc-evaluation/
├── packages/
│   ├── backend/                    # NestJS API server
│   │   ├── src/
│   │   │   ├── application/        # Use cases and commands
│   │   │   │   ├── commands/       # Command patterns
│   │   │   │   └── use-cases/      # Business logic
│   │   │   ├── domain/             # Domain entities and repositories
│   │   │   │   ├── entities/       # Business entities
│   │   │   │   ├── exceptions/     # Domain exceptions
│   │   │   │   └── repositories/   # Repository interfaces
│   │   │   ├── infrastructure/     # External concerns
│   │   │   │   ├── database/       # MongoDB schemas and config
│   │   │   │   └── repositories/   # Repository implementations
│   │   │   └── presentation/       # Controllers and DTOs
│   │   │       ├── controllers/    # REST API controllers
│   │   │       ├── dtos/           # Data transfer objects
│   │   │       └── modules/        # NestJS modules
│   │   └── uploads/                # File upload storage
│   ├── frontend/                   # React application
│   │   ├── src/
│   │   │   ├── components/         # Reusable components
│   │   │   ├── pages/              # Page components
│   │   │   ├── services/           # API services
│   │   │   ├── types/              # TypeScript types
│   │   │   └── utils/              # Utility functions
│   │   └── dist/                   # Build output
│   └── shared/                     # Shared TypeScript types
│       └── src/
│           ├── interfaces.ts       # Shared interfaces
│           └── enums.ts            # Shared enums
├── scripts/
│   └── init-mongo.js               # Database initialization
├── docker-compose.yml              # Docker services
└── package.json                    # Workspace configuration
```

## Prerequisites

- **Node.js** >= 18.0.0
- **PNPM** >= 8.0.0
- **MongoDB** >= 7.0 (or use Docker)
- **Docker & Docker Compose** (optional, for containerized setup)

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd afc-evaluation
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Environment Setup

#### Backend Environment Variables

Create `packages/backend/.env`:

```env
DATABASE_URI=mongodb://admin:password@localhost:27017/afc-evaluation?authSource=admin
PORT=3001
NODE_ENV=development
```

#### Frontend Environment Variables

Create `packages/frontend/.env`:

```env
# API Configuration
# For development, use the proxy configured in vite.config.ts
# For production, set this to your backend URL
VITE_API_URL=http://localhost:3001/api/v1
```

### 4. Database Setup

#### Option A: Using Docker (Recommended)

```bash
# Start MongoDB with Docker Compose
docker-compose up mongodb -d

# The database will be automatically initialized with sample data
```

#### Option B: Local MongoDB

1. Install and start MongoDB locally
2. Create database and user:
   ```bash
   mongosh
   ```
   ```javascript
   use afc-evaluation
   db.createUser({
     user: "admin",
     pwd: "password",
     roles: [{role: "readWrite", db: "afc-evaluation"}]
   })
   ```
3. Initialize sample data:
   ```bash
   mongosh mongodb://admin:password@localhost:27017/afc-evaluation --authenticationDatabase admin < scripts/init-mongo.js
   ```

### 5. Start Development Servers

#### Start All Services

```bash
# Start both backend and frontend
pnpm dev
```

#### Start Services Individually

```bash
# Backend only (runs on http://localhost:3001)
pnpm dev:backend

# Frontend only (runs on http://localhost:5173)
pnpm dev:frontend
```

### 6. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **API Documentation**: http://localhost:3001/api/v1 (if Swagger is configured)

## Database Schema

The application includes the following collections:

### Grades (Skill Levels)
- NIVEAU 1 – DÉBUTANT (Beginner)
- NIVEAU 2 – INTERMÉDIAIRE (Intermediate)
- NIVEAU 3 – AVANCÉ (Advanced)
- NIVEAU 4 – EXPERT (Expert)
- NIVEAU 5 – ÉLITE / PRO (Elite/Pro)

### Weight Categories
- Strawweight (up to 52.2 kg)
- Flyweight (up to 56.7 kg)
- Bantamweight (up to 61.2 kg)
- Featherweight (up to 65.8 kg)
- Lightweight (up to 70.3 kg)
- Welterweight (up to 77.1 kg)
- Middleweight (up to 83.9 kg)
- Light Heavyweight (up to 93.0 kg)
- Heavyweight (up to 120.2 kg)
- Super Heavyweight (over 120.2 kg)

### Competitor Types
- Amateur
- Professional (Pro)

## Available Scripts

### Root Level Scripts

```bash
# Development
pnpm dev                    # Start both backend and frontend
pnpm dev:backend           # Start backend only
pnpm dev:frontend          # Start frontend only

# Building
pnpm build                 # Build both projects
pnpm build:backend         # Build backend only
pnpm build:frontend        # Build frontend only

# Production
pnpm start:backend         # Start backend in production mode
pnpm start:frontend        # Start frontend in production mode

# Code Quality
pnpm lint                  # Lint all packages
pnpm test                  # Build shared code, backend and frontend, then run API and browser tests
```

### Backend Scripts

```bash
cd packages/backend

pnpm dev                   # Start with hot reload
pnpm build                 # Build for production
pnpm start:prod           # Start in production mode
pnpm lint                  # ESLint
pnpm test                  # Jest tests
pnpm test:watch           # Jest in watch mode
pnpm test:cov             # Test coverage
```

### Frontend Scripts

```bash
cd packages/frontend

pnpm dev                   # Start development server
pnpm build                 # Build for production
pnpm preview              # Preview production build
pnpm lint                  # ESLint
```

## Docker Deployment

### Full Stack with Docker Compose

```bash
# Build and start all services
docker-compose up --build

# Start in detached mode
docker-compose up -d

# Stop all services
docker-compose down
```

### Services
- **MongoDB**: Port 27017
- **Backend**: Port 3001
- **Frontend**: Port 5173

## API Endpoints

The backend provides RESTful APIs for:

- **Fighters**: `/api/v1/fighters`
- **Evaluations**: `/api/v1/evaluations`
- **Grades**: `/api/v1/grades`
- **Weight Categories**: `/api/v1/weight-categories`
- **Competitors**: `/api/v1/competitors`

Each endpoint supports standard CRUD operations with search and pagination capabilities.

## File Uploads

Fighter portraits are stored in:
- **Development**: `packages/backend/uploads/`
- **Production**: Docker volume mounted storage

Portraits must be PNG or JPEG under 2 MiB. Use the authenticated GET /api/v1/fighters/:id/photo endpoint. Public static image paths are no longer served.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Submit a pull request

## Development Guidelines

- Follow TypeScript strict mode
- Use clean architecture patterns
- Write unit tests for business logic
- Follow the established code style (ESLint + Prettier)
- Use conventional commit messages

## Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill processes using ports 3001 or 5173
   npx kill-port 3001 5173
   ```

2. **Database connection failed**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify database credentials

3. **PNPM command not found**
   ```bash
   npm install -g pnpm
   ```

4. **Module not found in shared package**
   ```bash
   # Rebuild shared package
   cd packages/shared && pnpm build
   ```

### Logs

- **Backend logs**: Check console output or configure logging
- **Frontend logs**: Check browser console
- **Database logs**: Check MongoDB logs or Docker container logs

## License

This project is licensed under the UNLICENSED license.
