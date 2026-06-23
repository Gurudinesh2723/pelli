import * as model from '../models/PremarriagePackage.js';
import { createServiceController } from './serviceController.js';
const ctrl = createServiceController({ getAll: model.getPackages, getById: model.getPackageById, getCategories: model.getPremarriageCategories }, 'packages');
export const listPackages = ctrl.list;
export const getPackage = ctrl.getOne;
export const listPremarriageCategories = ctrl.listCategories;
