import * as model from '../models/Gift.js';
import { createServiceController } from './serviceController.js';
const ctrl = createServiceController({ getAll: model.getGifts, getById: model.getGiftById, getCategories: model.getGiftCategories }, 'gifts');
export const listGifts = ctrl.list;
export const getGift = ctrl.getOne;
export const listGiftCategories = ctrl.listCategories;
