import * as model from '../models/Decorator.js';
import { createServiceController } from './serviceController.js';
const ctrl = createServiceController({ getAll: model.getDecorators, getById: model.getDecoratorById, getCategories: model.getDecoratorCategories }, 'decorators');
export const listDecorators = ctrl.list;
export const getDecorator = ctrl.getOne;
export const listDecoratorCategories = ctrl.listCategories;
