import { AuthService } from '../auth.service';
import pool from '../../db/connection';
import bcrypt from 'bcryptjs';

jest.mock('../../db/connection');
jest.mock('bcryptjs');

describe('AuthService', () => {
  let authService: AuthService;
  let mockQuery: jest.Mock;

  beforeEach(() => {
    authService = new AuthService();
    mockQuery = jest.fn();
    (pool.query as jest.Mock) = mockQuery;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const email = 'test@example.com';
      const password = 'password123';
      const hashedPassword = 'hashedPassword';

      mockQuery
        .mockResolvedValueOnce({ rows: [] }) // User doesn't exist
        .mockResolvedValueOnce({
          rows: [{ id: 1, email, role: 'user', created_at: new Date() }],
        });

      (bcrypt.hash as jest.Mock) = jest.fn().mockResolvedValue(hashedPassword);

      const result = await authService.register(email, password);

      expect(result.user.email).toBe(email);
      expect(result.token).toBeDefined();
      expect(mockQuery).toHaveBeenCalledTimes(2);
    });

    it('should throw error if user already exists', async () => {
      const email = 'existing@example.com';
      const password = 'password123';

      mockQuery.mockResolvedValueOnce({ rows: [{ id: 1 }] }); // User exists

      await expect(authService.register(email, password)).rejects.toThrow('User already exists');
    });
  });

  describe('login', () => {
    it('should login user successfully with valid credentials', async () => {
      const email = 'test@example.com';
      const password = 'password123';
      const hashedPassword = 'hashedPassword';

      mockQuery.mockResolvedValueOnce({
        rows: [
          {
            id: 1,
            email,
            password: hashedPassword,
            role: 'user',
            created_at: new Date(),
          },
        ],
      });

      (bcrypt.compare as jest.Mock) = jest.fn().mockResolvedValue(true);

      const result = await authService.login(email, password);

      expect(result.user.email).toBe(email);
      expect(result.token).toBeDefined();
      expect(result.user).not.toHaveProperty('password');
    });

    it('should throw error if user does not exist', async () => {
      const email = 'nonexistent@example.com';
      const password = 'password123';

      mockQuery.mockResolvedValueOnce({ rows: [] });

      await expect(authService.login(email, password)).rejects.toThrow('Invalid credentials');
    });

    it('should throw error if password is incorrect', async () => {
      const email = 'test@example.com';
      const password = 'wrongpassword';
      const hashedPassword = 'hashedPassword';

      mockQuery.mockResolvedValueOnce({
        rows: [
          {
            id: 1,
            email,
            password: hashedPassword,
            role: 'user',
            created_at: new Date(),
          },
        ],
      });

      (bcrypt.compare as jest.Mock) = jest.fn().mockResolvedValue(false);

      await expect(authService.login(email, password)).rejects.toThrow('Invalid credentials');
    });
  });
});

