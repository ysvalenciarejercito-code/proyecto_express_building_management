import { Router } from 'express';
import * as maintenanceController from '../controllers/maintenance.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Todas las rutas de mantenimiento requieren autenticación
router.use(authMiddleware);

// GET /api/v1/maintenance — listar todos
router.get('/', maintenanceController.getAll);

// GET /api/v1/maintenance/:id — obtener uno por ID
router.get('/:id', maintenanceController.getById);

// POST /api/v1/maintenance — crear uno nuevo
router.post('/', maintenanceController.create);

// PATCH /api/v1/maintenance/:id — actualizar parcialmente
router.patch('/:id', maintenanceController.update);

// DELETE /api/v1/maintenance/:id — eliminar
router.delete('/:id', maintenanceController.remove);

export default router;
