import { createServiceModel } from './ServiceModel.js';
const m = createServiceModel('entertainers', 'entertainer_id');
export const getEntertainers = m.getAll;
export const getEntertainerById = m.getById;
export const getEntertainmentCategories = m.getCategories;
export const bulkInsertEntertainers = m.bulkInsert;
