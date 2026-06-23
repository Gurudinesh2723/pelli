import { Router } from 'express';
import { listRentals, getRental, listRentalCategories } from '../controllers/rentalController.js';
const router = Router();
router.get('/', listRentals);
router.get('/categories', listRentalCategories);
router.get('/:id', getRental);
export default router;
