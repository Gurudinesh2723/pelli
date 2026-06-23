import { Router } from 'express';
import { listHotels, getHotel, listAccommodationCategories } from '../controllers/accommodationController.js';
const router = Router();
router.get('/', listHotels);
router.get('/categories', listAccommodationCategories);
router.get('/:id', getHotel);
export default router;
