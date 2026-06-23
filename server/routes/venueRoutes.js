import { Router } from 'express';
import { listVenues, getVenue, listVenueLocations } from '../controllers/venueController.js';

const router = Router();

router.get('/', listVenues);
router.get('/locations', listVenueLocations);
router.get('/:id', getVenue);

export default router;
