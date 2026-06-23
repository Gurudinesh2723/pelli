import { Router } from 'express';
import { listVehicles, getVehicle, listVehicleCategories } from '../controllers/vehicleController.js';
const router = Router();
router.get('/', listVehicles);
router.get('/categories', listVehicleCategories);
router.get('/:id', getVehicle);
export default router;
