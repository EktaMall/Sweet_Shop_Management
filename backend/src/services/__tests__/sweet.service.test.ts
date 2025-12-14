import { SweetService } from '../sweet.service';
import pool from '../../db/connection';

jest.mock('../../db/connection');

describe('SweetService', () => {
  let sweetService: SweetService;
  let mockQuery: jest.Mock;

  beforeEach(() => {
    sweetService = new SweetService();
    mockQuery = jest.fn();
    (pool.query as jest.Mock) = mockQuery;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a new sweet', async () => {
      const sweetData = {
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 2.99,
        quantity: 100,
      };

      const createdSweet = { id: 1, ...sweetData, created_at: new Date(), updated_at: new Date() };
      mockQuery.mockResolvedValueOnce({ rows: [createdSweet] });

      const result = await sweetService.create(sweetData);

      expect(result).toEqual(createdSweet);
      expect(mockQuery).toHaveBeenCalledWith(
        'INSERT INTO sweets (name, category, price, quantity) VALUES ($1, $2, $3, $4) RETURNING *',
        [sweetData.name, sweetData.category, sweetData.price, sweetData.quantity]
      );
    });
  });

  describe('findAll', () => {
    it('should return all sweets', async () => {
      const sweets = [
        { id: 1, name: 'Sweet 1', category: 'Category 1', price: 1.99, quantity: 50, created_at: new Date(), updated_at: new Date() },
        { id: 2, name: 'Sweet 2', category: 'Category 2', price: 2.99, quantity: 30, created_at: new Date(), updated_at: new Date() },
      ];

      mockQuery.mockResolvedValueOnce({ rows: sweets });

      const result = await sweetService.findAll();

      expect(result).toEqual(sweets);
      expect(result.length).toBe(2);
    });
  });

  describe('findById', () => {
    it('should return a sweet by id', async () => {
      const sweet = { id: 1, name: 'Sweet 1', category: 'Category 1', price: 1.99, quantity: 50, created_at: new Date(), updated_at: new Date() };
      mockQuery.mockResolvedValueOnce({ rows: [sweet] });

      const result = await sweetService.findById(1);

      expect(result).toEqual(sweet);
    });

    it('should return null if sweet not found', async () => {
      mockQuery.mockResolvedValueOnce({ rows: [] });

      const result = await sweetService.findById(999);

      expect(result).toBeNull();
    });
  });

  describe('search', () => {
    it('should search sweets by name', async () => {
      const sweets = [{ id: 1, name: 'Chocolate Bar', category: 'Chocolate', price: 2.99, quantity: 100, created_at: new Date(), updated_at: new Date() }];
      mockQuery.mockResolvedValueOnce({ rows: sweets });

      const result = await sweetService.search({ name: 'Chocolate' });

      expect(result).toEqual(sweets);
      expect(mockQuery).toHaveBeenCalled();
    });

    it('should search sweets by category', async () => {
      const sweets = [{ id: 1, name: 'Chocolate Bar', category: 'Chocolate', price: 2.99, quantity: 100, created_at: new Date(), updated_at: new Date() }];
      mockQuery.mockResolvedValueOnce({ rows: sweets });

      const result = await sweetService.search({ category: 'Chocolate' });

      expect(result).toEqual(sweets);
    });

    it('should search sweets by price range', async () => {
      const sweets = [{ id: 1, name: 'Sweet', category: 'Category', price: 2.50, quantity: 100, created_at: new Date(), updated_at: new Date() }];
      mockQuery.mockResolvedValueOnce({ rows: sweets });

      const result = await sweetService.search({ minPrice: 1.0, maxPrice: 3.0 });

      expect(result).toEqual(sweets);
    });
  });

  describe('purchase', () => {
    it('should decrease quantity when purchasing', async () => {
      const sweet = { id: 1, name: 'Sweet', category: 'Category', price: 2.99, quantity: 10, created_at: new Date(), updated_at: new Date() };
      const updatedSweet = { ...sweet, quantity: 9 };

      mockQuery
        .mockResolvedValueOnce({ rows: [sweet] })
        .mockResolvedValueOnce({ rows: [updatedSweet] });

      const result = await sweetService.purchase(1, 1);

      expect(result?.quantity).toBe(9);
    });

    it('should throw error if sweet not found', async () => {
      mockQuery.mockResolvedValueOnce({ rows: [] });

      await expect(sweetService.purchase(999, 1)).rejects.toThrow('Sweet not found');
    });

    it('should throw error if insufficient quantity', async () => {
      const sweet = { id: 1, name: 'Sweet', category: 'Category', price: 2.99, quantity: 5, created_at: new Date(), updated_at: new Date() };
      mockQuery.mockResolvedValueOnce({ rows: [sweet] });

      await expect(sweetService.purchase(1, 10)).rejects.toThrow('Insufficient quantity');
    });
  });

  describe('restock', () => {
    it('should increase quantity when restocking', async () => {
      const sweet = { id: 1, name: 'Sweet', category: 'Category', price: 2.99, quantity: 10, created_at: new Date(), updated_at: new Date() };
      const updatedSweet = { ...sweet, quantity: 25 };

      mockQuery
        .mockResolvedValueOnce({ rows: [sweet] })
        .mockResolvedValueOnce({ rows: [updatedSweet] });

      const result = await sweetService.restock(1, 15);

      expect(result?.quantity).toBe(25);
    });

    it('should throw error if sweet not found', async () => {
      mockQuery.mockResolvedValueOnce({ rows: [] });

      await expect(sweetService.restock(999, 10)).rejects.toThrow('Sweet not found');
    });
  });
});

