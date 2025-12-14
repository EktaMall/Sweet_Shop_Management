import { Request, Response } from 'express';
import { SweetService } from '../services/sweet.service';
import { validationResult } from 'express-validator';
import { AuthRequest } from '../types';

const sweetService = new SweetService();

export class SweetController {
  async create(req: AuthRequest, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const sweet = await sweetService.create(req.body);
      res.status(201).json(sweet);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async findAll(req: Request, res: Response) {
    try {
      const sweets = await sweetService.findAll();
      res.json(sweets);
    } catch (error: any) {
      console.error('Find all error:', error);
      res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  async search(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, category, minPrice, maxPrice } = req.query;
      const criteria = {
        name: name as string | undefined,
        category: category as string | undefined,
        minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
        maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
      };
      const sweets = await sweetService.search(criteria);
      res.json(sweets);
    } catch (error: any) {
      console.error('Search error:', error);
      res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  async update(req: AuthRequest, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const id = parseInt(req.params.id);
      const sweet = await sweetService.update(id, req.body);
      
      if (!sweet) {
        return res.status(404).json({ error: 'Sweet not found' });
      }

      res.json(sweet);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async delete(req: AuthRequest, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const deleted = await sweetService.delete(id);
      
      if (!deleted) {
        return res.status(404).json({ error: 'Sweet not found' });
      }

      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async purchase(req: AuthRequest, res: Response) {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid sweet ID' });
      }

      const quantity = parseInt(req.body.quantity) || 1;
      if (isNaN(quantity) || quantity < 1) {
        return res.status(400).json({ error: 'Invalid quantity' });
      }
      
      const sweet = await sweetService.purchase(id, quantity);
      res.json(sweet);
    } catch (error: any) {
      console.error('Purchase error:', error);
      if (error.message === 'Sweet not found') {
        return res.status(404).json({ error: error.message });
      }
      if (error.message === 'Insufficient quantity') {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  async restock(req: AuthRequest, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const id = parseInt(req.params.id);
      const quantity = parseInt(req.body.quantity);
      
      const sweet = await sweetService.restock(id, quantity);
      
      if (!sweet) {
        return res.status(404).json({ error: 'Sweet not found' });
      }

      res.json(sweet);
    } catch (error: any) {
      if (error.message === 'Sweet not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

