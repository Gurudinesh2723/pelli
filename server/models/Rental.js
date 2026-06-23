import { createServiceModel } from './ServiceModel.js';
const m = createServiceModel('rentals', 'rental_id');
export const getRentals = m.getAll;
export const getRentalById = m.getById;
export const getRentalCategories = m.getCategories;
export const bulkInsertRentals = m.bulkInsert;
