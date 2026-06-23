import { createServiceModel } from './ServiceModel.js';
const m = createServiceModel('gifts', 'gift_id');
export const getGifts = m.getAll;
export const getGiftById = m.getById;
export const getGiftCategories = m.getCategories;
export const bulkInsertGifts = m.bulkInsert;
