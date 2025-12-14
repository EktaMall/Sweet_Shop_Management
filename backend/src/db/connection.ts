import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Test connection on startup
pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

// Test connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Database connection error:', err.message);
    console.error('Please ensure:');
    console.error('1. Docker Desktop is running');
    console.error('2. Database is started: docker-compose up -d');
    console.error('3. Migrations are run: npm run migrate');
  } else {
    console.log('Database connected successfully');
  }
});

export default pool;

