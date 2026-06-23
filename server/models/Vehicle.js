import { createServiceModel } from './ServiceModel.js';
const m = createServiceModel('vehicles', 'vehicle_id');
export const getVehicles = m.getAll;
export const getVehicleById = m.getById;
export const getVehicleCategories = m.getCategories;
export const bulkInsertVehicles = m.bulkInsert;
