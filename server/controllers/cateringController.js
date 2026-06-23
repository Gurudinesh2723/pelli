import * as model from '../models/Caterer.js';
import { createServiceController } from './serviceController.js';
const ctrl = createServiceController({ getAll: model.getCaterers, getById: model.getCatererById, getCategories: model.getCateringCategories }, 'caterers');
export const listCaterers = ctrl.list;
export const getCaterer = ctrl.getOne;
export const listCateringCategories = ctrl.listCategories;
