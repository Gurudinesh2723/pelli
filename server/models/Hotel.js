import { createServiceModel } from './ServiceModel.js';
const m = createServiceModel('hotels', 'hotel_id');
export const getHotels = m.getAll;
export const getHotelById = m.getById;
export const getAccommodationCategories = m.getCategories;
export const bulkInsertHotels = m.bulkInsert;
