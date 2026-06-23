import { Router } from 'express';
import { listMakeupArtists, getMakeupArtist, listMakeupFilters } from '../controllers/makeupController.js';

const router = Router();

router.get('/', listMakeupArtists);
router.get('/filters', listMakeupFilters);
router.get('/:id', getMakeupArtist);

export default router;
