import { Router } from 'express';
import * as ownerController from '../controllers/owner.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Todas las rutas de propietarios requieren autenticación
router.use(authMiddleware);

// GET /api/v1/owners — listar todos
router.get('/', ownerController.getAll);

// GET /api/v1/owners/:id — obtener uno por ID
router.get('/:id', ownerController.getById);

// POST /api/v1/owners — crear uno nuevo
router.post('/', ownerController.create);

// PATCH /api/v1/owners/:id — actualizar parcialmente
router.patch('/:id', ownerController.update);

// DELETE /api/v1/owners/:id — eliminar
router.delete('/:id', ownerController.remove);

export default router;
