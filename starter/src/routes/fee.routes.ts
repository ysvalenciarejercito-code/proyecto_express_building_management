import { Router } from 'express';
import * as feeController from '../controllers/fee.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Todas las rutas de cuotas requieren autenticación
router.use(authMiddleware);

// GET /api/v1/fees — listar todas
router.get('/', feeController.getAll);

// GET /api/v1/fees/:id — obtener una por ID
router.get('/:id', feeController.getById);

// POST /api/v1/fees — crear una nueva
router.post('/', feeController.create);

// PATCH /api/v1/fees/:id — actualizar parcialmente (ej. marcar como pagada)
router.patch('/:id', feeController.update);

// DELETE /api/v1/fees/:id — eliminar
router.delete('/:id', feeController.remove);

export default router;
