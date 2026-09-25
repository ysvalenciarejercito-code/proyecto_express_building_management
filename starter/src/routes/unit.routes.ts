import { Router } from 'express';
import {
  getUnits,
  getUnitById,
  createUnit,
  updateUnit,
  deleteUnit,
} from '../controllers/unit.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/requireRole.js';

const router = Router();

// ============================================
// Políticas de acceso — Unit (Unidad del edificio)
// ============================================
// - Público: ver el catálogo de unidades (GET) no requiere cuenta.
// - Autenticado: crear una unidad y editar (solo si eres el creador o admin).
// - Solo admin: eliminar una unidad.
//
// IMPORTANTE: requireRole SIEMPRE después de authMiddleware

// GET /api/v1/units — público
router.get('/', getUnits);

// GET /api/v1/units/:id — público
router.get('/:id', getUnitById);

// POST /api/v1/units — crear: requiere autenticación
router.post('/', authMiddleware, createUnit);

// PATCH /api/v1/units/:id — actualizar: autenticado (service verifica dueño o admin)
router.patch('/:id', authMiddleware, updateUnit);

// DELETE /api/v1/units/:id — eliminar: solo admin
router.delete('/:id', authMiddleware, requireRole('admin'), deleteUnit);

export default router;
