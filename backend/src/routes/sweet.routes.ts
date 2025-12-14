import { Router } from 'express';
import { SweetController } from '../controllers/sweet.controller';
import { authenticate, requireAdmin } from '../middleware/auth';
import {
  createSweetValidation,
  updateSweetValidation,
  restockValidation,
  searchSweetValidation,
} from '../middleware/validation';

const router = Router();
const sweetController = new SweetController();

// Public routes
router.get('/', sweetController.findAll.bind(sweetController));
router.get('/search', searchSweetValidation, sweetController.search.bind(sweetController));

// Protected routes
router.post('/', authenticate, requireAdmin, createSweetValidation, sweetController.create.bind(sweetController));
router.put('/:id', authenticate, requireAdmin, updateSweetValidation, sweetController.update.bind(sweetController));
router.delete('/:id', authenticate, requireAdmin, sweetController.delete.bind(sweetController));
router.post('/:id/purchase', authenticate, sweetController.purchase.bind(sweetController));
router.post('/:id/restock', authenticate, requireAdmin, restockValidation, sweetController.restock.bind(sweetController));

export default router;

