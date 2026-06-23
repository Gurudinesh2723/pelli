import { createServiceModel } from './ServiceModel.js';
const m = createServiceModel('photographers', 'photographer_id');
export const getPhotographers = m.getAll;
export const getPhotographerById = m.getById;
export const getPhotographyCategories = m.getCategories;
export const bulkInsertPhotographers = m.bulkInsert;
