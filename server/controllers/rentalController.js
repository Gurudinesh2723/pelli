import * as model from '../models/Rental.js';
import { createServiceController } from './serviceController.js';
const ctrl = createServiceController({ getAll: model.getRentals, getById: model.getRentalById, getCategories: model.getRentalCategories }, 'rentals');
export const listRentals = ctrl.list;
export const getRental = ctrl.getOne;
export const listRentalCategories = ctrl.listCategories;
