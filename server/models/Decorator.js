import { createServiceModel } from './ServiceModel.js';
const m = createServiceModel('decorators', 'decorator_id');
export const getDecorators = m.getAll;
export const getDecoratorById = m.getById;
export const getDecoratorCategories = m.getCategories;
export const bulkInsertDecorators = m.bulkInsert;
