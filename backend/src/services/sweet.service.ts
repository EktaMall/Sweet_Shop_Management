import pool from '../db/connection';
import { Sweet, CreateSweetDto, UpdateSweetDto, SearchSweetDto } from '../types';

export class SweetService {
  async create(data: CreateSweetDto): Promise<Sweet> {
    const result = await pool.query(
      'INSERT INTO sweets (name, category, price, quantity) VALUES ($1, $2, $3, $4) RETURNING *',
      [data.name, data.category, data.price, data.quantity]
    );
    return result.rows[0];
  }

  async findAll(): Promise<Sweet[]> {
    try {
      const result = await pool.query('SELECT * FROM sweets ORDER BY created_at DESC');
      return result.rows;
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    }
  }

  async findById(id: number): Promise<Sweet | null> {
    const result = await pool.query('SELECT * FROM sweets WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async search(criteria: SearchSweetDto): Promise<Sweet[]> {
    let query = 'SELECT * FROM sweets WHERE 1=1';
    const params: any[] = [];
    let paramCount = 0;

    if (criteria.name) {
      paramCount++;
      query += ` AND name ILIKE $${paramCount}`;
      params.push(`%${criteria.name}%`);
    }

    if (criteria.category) {
      paramCount++;
      query += ` AND category = $${paramCount}`;
      params.push(criteria.category);
    }

    if (criteria.minPrice !== undefined) {
      paramCount++;
      query += ` AND price >= $${paramCount}`;
      params.push(criteria.minPrice);
    }

    if (criteria.maxPrice !== undefined) {
      paramCount++;
      query += ` AND price <= $${paramCount}`;
      params.push(criteria.maxPrice);
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    return result.rows;
  }

  async update(id: number, data: UpdateSweetDto): Promise<Sweet | null> {
    const updates: string[] = [];
    const values: any[] = [];
    let paramCount = 0;

    if (data.name !== undefined) {
      paramCount++;
      updates.push(`name = $${paramCount}`);
      values.push(data.name);
    }

    if (data.category !== undefined) {
      paramCount++;
      updates.push(`category = $${paramCount}`);
      values.push(data.category);
    }

    if (data.price !== undefined) {
      paramCount++;
      updates.push(`price = $${paramCount}`);
      values.push(data.price);
    }

    if (data.quantity !== undefined) {
      paramCount++;
      updates.push(`quantity = $${paramCount}`);
      values.push(data.quantity);
    }

    if (updates.length === 0) {
      return this.findById(id);
    }

    paramCount++;
    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const result = await pool.query(
      `UPDATE sweets SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );

    return result.rows[0] || null;
  }

  async delete(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM sweets WHERE id = $1 RETURNING id', [id]);
    return result.rows.length > 0;
  }

  async purchase(id: number, quantity: number = 1): Promise<Sweet | null> {
    const sweet = await this.findById(id);
    if (!sweet) {
      throw new Error('Sweet not found');
    }

    if (sweet.quantity < quantity) {
      throw new Error('Insufficient quantity');
    }

    const result = await pool.query(
      'UPDATE sweets SET quantity = quantity - $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [quantity, id]
    );

    return result.rows[0] || null;
  }

  async restock(id: number, quantity: number): Promise<Sweet | null> {
    const sweet = await this.findById(id);
    if (!sweet) {
      throw new Error('Sweet not found');
    }

    const result = await pool.query(
      'UPDATE sweets SET quantity = quantity + $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [quantity, id]
    );

    return result.rows[0] || null;
  }
}

