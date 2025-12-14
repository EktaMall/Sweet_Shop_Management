export interface User {
  id: number;
  email: string;
  password: string;
  role: 'user' | 'admin';
  created_at: Date;
}

export interface Sweet {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  created_at: Date;
  updated_at: Date;
}

export interface CreateSweetDto {
  name: string;
  category: string;
  price: number;
  quantity: number;
}

export interface UpdateSweetDto {
  name?: string;
  category?: string;
  price?: number;
  quantity?: number;
}

export interface SearchSweetDto {
  name?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface AuthRequest extends Express.Request {
  user?: {
    id: number;
    email: string;
    role: string;
  };
}

