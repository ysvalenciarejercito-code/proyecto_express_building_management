import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import {
  getAllHandler,
  getByIdHandler,
  createHandler,
  updateHandler,
  deleteHandler,
} from '../controllers/units.controller.js';

// ============================================================
// UNITS ROUTER — Administración de Edificios
// ============================================================

export const unitsRouter = Router();

unitsRouter.get('/', getAllHandler);
unitsRouter.get('/:id', getByIdHandler);
unitsRouter.post('/', authenticate, createHandler);
unitsRouter.put('/:id', authenticate, updateHandler);
unitsRouter.delete('/:id', authenticate, deleteHandler);
