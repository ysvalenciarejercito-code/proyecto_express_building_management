import { Router } from 'express';
import * as unitController from '../controllers/unit.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Todas las rutas de unidades requieren autenticación
router.use(authMiddleware);

// GET /api/v1/units — listar todas
router.get('/', unitController.getAll);

// GET /api/v1/units/:id — obtener una por ID
router.get('/:id', unitController.getById);

// POST /api/v1/units — crear una nueva
router.post('/', unitController.create);

// PATCH /api/v1/units/:id — actualizar parcialmente
router.patch('/:id', unitController.update);

// DELETE /api/v1/units/:id — eliminar
router.delete('/:id', unitController.remove);

export default router;
