// ============================================
// ROUTES — Mapeo de URLs a controllers
// ============================================
// Las rutas solo conectan: URL + Método HTTP → controller.
// Sin lógica ni acceso a servicios directamente.

import { Router } from 'express';
import * as controller from '../controllers/units.controller';

export const unitsRouter = Router();

unitsRouter.get('/', controller.getAll);
unitsRouter.get('/:id', controller.getById);
unitsRouter.post('/', controller.create);
unitsRouter.put('/:id', controller.update);
unitsRouter.delete('/:id', controller.remove);