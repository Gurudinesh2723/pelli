import * as model from '../models/Entertainer.js';
import { createServiceController } from './serviceController.js';
const ctrl = createServiceController({ getAll: model.getEntertainers, getById: model.getEntertainerById, getCategories: model.getEntertainmentCategories }, 'entertainers');
export const listEntertainers = ctrl.list;
export const getEntertainer = ctrl.getOne;
export const listEntertainmentCategories = ctrl.listCategories;
