import * as model from '../models/Hotel.js';
import { createServiceController } from './serviceController.js';
const ctrl = createServiceController({ getAll: model.getHotels, getById: model.getHotelById, getCategories: model.getAccommodationCategories }, 'hotels');
export const listHotels = ctrl.list;
export const getHotel = ctrl.getOne;
export const listAccommodationCategories = ctrl.listCategories;
