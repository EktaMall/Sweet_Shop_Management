# Sweet Shop Management System

A full-stack application for managing a sweet shop inventory, built with Test-Driven Development (TDD) principles.

## Project Overview

This application provides a complete solution for managing a sweet shop, including:
- User authentication and authorization
- Sweet inventory management
- Purchase and restock operations
- Admin functionality for managing sweets

## Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **Testing**: Jest

### Frontend
- **Framework**: React with TypeScript
- **Build Tool**: Vite
- **Styling**: CSS Modules
- **Testing**: React Testing Library

## Project Structure

```
sweet-shop/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── tests/
│   │   └── app.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml
└── README.md
```

## Setup Instructions

> **Quick Start**: For detailed step-by-step setup instructions, see [SETUP.md](./SETUP.md)

### Prerequisites
- Node.js (v18 or higher)
- Docker and Docker Compose (for PostgreSQL)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start PostgreSQL using Docker Compose (from the project root):
```bash
# From the project root directory
docker-compose up -d
```

4. Set up environment variables. Create a `.env` file in the backend directory:
```env
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/sweetshop
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

5. Run database migrations:
```bash
npm run migrate
```

6. Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

### Default Admin Credentials

A default admin user is automatically created during database migration. You can use these credentials to log in:

- **Email**: `admin@sweetshop.com`
- **Password**: `admin123`

> **Important**: Change the admin password in production! The admin account has full access to create, update, and delete sweets, as well as restock inventory.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### How to Access Admin Features

1. **Login with Admin Account**:
   - Go to `http://localhost:5173/login`
   - Use the default admin credentials:
     - Email: `admin@sweetshop.com`
     - Password: `admin123`

2. **Admin Features Available**:
   - Add new sweets (button: "+ Add New Sweet")
   - Edit existing sweets (button: "Edit" on each sweet card)
   - Delete sweets (button: "Delete" on each sweet card)
   - Restock inventory (input field and "Restock" button on each sweet card)

3. **Regular User Features**:
   - View all sweets
   - Search and filter sweets
   - Purchase sweets (decreases quantity)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
  - Body: `{ "email": "user@example.com", "password": "password123" }`
  - Returns: `{ "user": {...}, "token": "..." }`
- `POST /api/auth/login` - Login user
  - Body: `{ "email": "user@example.com", "password": "password123" }`
  - Returns: `{ "user": {...}, "token": "..." }`

### Sweets

#### Public Endpoints (No authentication required)
- `GET /api/sweets` - Get all sweets
  - Returns: Array of all sweets
- `GET /api/sweets/search` - Search sweets by name, category, or price range
  - Query params: `?name=chocolate&category=Chocolate&minPrice=1.00&maxPrice=5.00`
  - Returns: Array of matching sweets

#### Protected Endpoints (Require authentication)
- `POST /api/sweets` - Add a new sweet **(Admin only)**
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ "name": "Sweet Name", "category": "Category", "price": 2.99, "quantity": 100 }`
  - Returns: Created sweet object
- `PUT /api/sweets/:id` - Update a sweet **(Admin only)**
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ "name": "Updated Name", "price": 3.99, ... }` (all fields optional)
  - Returns: Updated sweet object
- `DELETE /api/sweets/:id` - Delete a sweet **(Admin only)**
  - Headers: `Authorization: Bearer <token>`
  - Returns: 204 No Content

### Inventory

#### Protected Endpoints (Require authentication)
- `POST /api/sweets/:id/purchase` - Purchase a sweet (decreases quantity)
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ "quantity": 1 }` (optional, defaults to 1)
  - Returns: Updated sweet object
- `POST /api/sweets/:id/restock` - Restock a sweet (increases quantity) **(Admin only)**
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ "quantity": 50 }`
  - Returns: Updated sweet object

### Authentication Notes
- All protected endpoints require a JWT token in the Authorization header
- Admin-only endpoints require the user's role to be `"admin"`
- Regular users can purchase sweets but cannot add, update, delete, or restock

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

## My AI Usage

### AI Tools Used
- **Cursor AI** - Used throughout the development process for code generation, debugging, and refactoring

### How AI Was Used

1. **Project Structure Setup**: Used AI to generate the initial project structure and configuration files (package.json, tsconfig.json, docker-compose.yml)

2. **Boilerplate Code Generation**: Leveraged AI to generate:
   - Express server setup and middleware configuration
   - Database models and schema definitions
   - Authentication middleware and JWT utilities
   - React component templates
   - API service layer code

3. **Test Writing**: Used AI to:
   - Generate test cases following TDD principles
   - Create mock data and test fixtures
   - Write integration tests for API endpoints
   - Generate unit tests for service layer functions

4. **Debugging**: AI assisted in:
   - Identifying and fixing TypeScript type errors
   - Resolving database connection issues
   - Debugging authentication flow problems
   - Fixing React component rendering issues

5. **Code Refactoring**: AI helped with:
   - Improving code structure and organization
   - Applying SOLID principles
   - Optimizing database queries
   - Enhancing error handling

### Reflection on AI Impact

Using AI tools significantly accelerated the development process, particularly for:
- Generating boilerplate code that follows best practices
- Writing comprehensive test suites
- Identifying potential bugs before manual testing
- Learning and applying new patterns and best practices

However, I ensured that:
- All AI-generated code was reviewed and understood
- Business logic was carefully implemented and tested
- The codebase maintains consistency and follows project conventions
- All tests pass and the application works as expected

The AI served as a powerful pair-programming partner, allowing me to focus on the architecture and business logic while it handled repetitive tasks and common patterns.

## Test Report

See [TEST_REPORT.md](./TEST_REPORT.md) for detailed test results and coverage information.

## Screenshots

### Login Page
![Login Page](./screenshots/login.png)

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Admin Features
![Admin Features](./screenshots/admin.png)

*(Note: Screenshots should be added after running the application)*

## License

MIT

