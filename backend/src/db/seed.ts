import pool from './connection';
import { CreateSweetDto } from '../types';

const sampleSweets: CreateSweetDto[] = [
  { name: 'Chocolate Bar', category: 'Chocolate', price: 2.99, quantity: 50 },
  { name: 'Gummy Bears', category: 'Gummies', price: 1.99, quantity: 100 },
  { name: 'Lollipop', category: 'Hard Candy', price: 0.99, quantity: 200 },
  { name: 'Caramel Candy', category: 'Caramel', price: 1.49, quantity: 75 },
  { name: 'Jelly Beans', category: 'Gummies', price: 3.49, quantity: 60 },
  { name: 'Sour Patch Kids', category: 'Sour Candy', price: 2.49, quantity: 80 },
  { name: 'Marshmallows', category: 'Soft Candy', price: 1.99, quantity: 90 },
  { name: 'Licorice', category: 'Hard Candy', price: 1.79, quantity: 70 },
  { name: 'Peppermint Candy', category: 'Hard Candy', price: 0.79, quantity: 150 },
  { name: 'Chocolate Truffles', category: 'Chocolate', price: 4.99, quantity: 40 },
  { name: 'Cotton Candy', category: 'Soft Candy', price: 2.99, quantity: 30 },
  { name: 'Rock Candy', category: 'Hard Candy', price: 1.29, quantity: 120 },
  { name: 'Fudge', category: 'Chocolate', price: 3.99, quantity: 45 },
  { name: 'Taffy', category: 'Soft Candy', price: 2.29, quantity: 65 },
  { name: 'Sour Gummy Worms', category: 'Sour Candy', price: 2.79, quantity: 85 },
  { name: 'Dark Chocolate Bar', category: 'Chocolate', price: 3.49, quantity: 55 },
  { name: 'Bubble Gum', category: 'Gummies', price: 0.49, quantity: 250 },
  { name: 'Candy Canes', category: 'Hard Candy', price: 1.99, quantity: 95 },
  { name: 'White Chocolate', category: 'Chocolate', price: 3.99, quantity: 35 },
  { name: 'Fruit Snacks', category: 'Gummies', price: 2.19, quantity: 110 },
];

async function seed() {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');

    // Clear existing sweets (optional - comment out if you want to keep existing data)
    // await client.query('DELETE FROM sweets');

    console.log('Seeding sweets...');
    
    for (const sweet of sampleSweets) {
      // Check if sweet already exists
      const existing = await client.query('SELECT id FROM sweets WHERE name = $1', [sweet.name]);
      
      if (existing.rows.length === 0) {
        await client.query(
          'INSERT INTO sweets (name, category, price, quantity) VALUES ($1, $2, $3, $4)',
          [sweet.name, sweet.category, sweet.price, sweet.quantity]
        );
        console.log(`✓ Added: ${sweet.name} - $${sweet.price.toFixed(2)}`);
      } else {
        console.log(`⊘ Skipped: ${sweet.name} (already exists)`);
      }
    }

    await client.query('COMMIT');
    console.log('\n✓ Seeding completed successfully!');
    
    // Show summary
    const result = await client.query('SELECT COUNT(*) as count FROM sweets');
    console.log(`Total sweets in database: ${result.rows[0].count}`);
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Seeding failed:', error);
    throw error;
  } finally {
    client.release();
  }
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

