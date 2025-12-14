# Quick Setup Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js v18 or higher installed (`node --version`)
- ✅ npm or yarn installed (`npm --version`)
- ✅ Docker Desktop installed and running
- ✅ Git installed (for version control)

## Step-by-Step Setup

### 1. Clone/Download the Repository

If using Git:
```bash
git clone <repository-url>
cd sweet-shop
```

### 2. Start Database

From the project root:
```bash
docker-compose up -d
```

Wait a few seconds for PostgreSQL to start. Verify it's running:
```bash
docker ps
```

You should see a container named `sweetshop-db` running.

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:
```env
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/sweetshop
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
NODE_ENV=development
```

**Important**: Change the `JWT_SECRET` to a secure random string in production!

Run migrations:
```bash
npm run migrate
```

You should see: "Migration completed successfully"

Start the backend server:
```bash
npm run dev
```

The backend should be running on `http://localhost:3000`

### 4. Frontend Setup

Open a new terminal window:

```bash
cd frontend
npm install
npm run dev
```

The frontend should be running on `http://localhost:5173`

### 5. Access the Application

1. Open your browser and go to `http://localhost:5173`
2. You can either:
   - Register a new account
   - Login with the default admin account:
     - Email: `admin@sweetshop.com`
     - Password: `admin123`

## Troubleshooting

### Database Connection Issues

If you get database connection errors:
1. Check if Docker is running: `docker ps`
2. Check if the container is healthy: `docker-compose ps`
3. Restart the database: `docker-compose restart`

### Port Already in Use

If port 3000 or 5173 is already in use:
- Backend: Change `PORT` in `backend/.env`
- Frontend: Change port in `frontend/vite.config.ts`

### Migration Errors

If migrations fail:
1. Stop the backend server
2. Drop and recreate the database:
   ```bash
   docker-compose down -v
   docker-compose up -d
   ```
3. Run migrations again: `npm run migrate`

## Running Tests

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Development Workflow

1. Make changes to code
2. Backend auto-reloads with `npm run dev` (using tsx watch)
3. Frontend auto-reloads with `npm run dev` (using Vite)
4. Run tests before committing: `npm test`
5. Commit with clear messages following TDD principles

## Production Build

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
```

The built files will be in `frontend/dist/`

## Stopping Services

To stop all services:
```bash
# Stop backend (Ctrl+C in terminal)
# Stop frontend (Ctrl+C in terminal)
# Stop database
docker-compose down
```

To stop and remove all data:
```bash
docker-compose down -v
```

