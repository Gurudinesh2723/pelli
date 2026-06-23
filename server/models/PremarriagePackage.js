import { createServiceModel } from './ServiceModel.js';
const m = createServiceModel('premarriage_packages', 'package_id');
export const getPackages = m.getAll;
export const getPackageById = m.getById;
export const getPremarriageCategories = m.getCategories;
export const bulkInsertPackages = m.bulkInsert;
