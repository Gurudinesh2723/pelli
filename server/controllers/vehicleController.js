import * as model from '../models/Vehicle.js';
import { createServiceController } from './serviceController.js';
const ctrl = createServiceController({ getAll: model.getVehicles, getById: model.getVehicleById, getCategories: model.getVehicleCategories }, 'vehicles');
export const listVehicles = ctrl.list;
export const getVehicle = ctrl.getOne;
export const listVehicleCategories = ctrl.listCategories;
