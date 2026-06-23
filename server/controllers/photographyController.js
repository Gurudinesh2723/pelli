import * as model from '../models/Photographer.js';
import { createServiceController } from './serviceController.js';
const ctrl = createServiceController({ getAll: model.getPhotographers, getById: model.getPhotographerById, getCategories: model.getPhotographyCategories }, 'photographers');
export const listPhotographers = ctrl.list;
export const getPhotographer = ctrl.getOne;
export const listPhotographyCategories = ctrl.listCategories;
