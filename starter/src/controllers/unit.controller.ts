import { Request, Response, NextFunction } from 'express';
import * as unitService from '../services/unit.service.js';
import { createUnitSchema, updateUnitSchema } from '../schemas/unit.schema.js';
import { AppError } from '../errors/AppError.js';

export async function getUnits(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const units = await unitService.findAll();
    res.json({ data: units, total: units.length });
  } catch (err) {
    next(err);
  }
}

export async function getUnitById(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const unit = await unitService.findById(req.params.id);
    if (!unit) throw new AppError(404, 'Unit not found');
    res.json({ data: unit });
  } catch (err) {
    next(err);
  }
}

export async function createUnit(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'Not authenticated');

    const { body } = createUnitSchema.parse({ body: req.body });
    const unit = await unitService.create(body, req.user.sub);
    res.status(201).json({ message: 'Unit created', data: unit });
  } catch (err) {
    next(err);
  }
}

export async function updateUnit(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'Not authenticated');

    const { body } = updateUnitSchema.parse({ body: req.body });
    const unit = await unitService.update(
      req.params.id,
      body,
      req.user.sub,
      req.user.role as string
    );

    if (!unit) throw new AppError(404, 'Unit not found');
    res.json({ message: 'Unit updated', data: unit });
  } catch (err) {
    if (err instanceof Error && err.message === 'FORBIDDEN') {
      return next(new AppError(403, 'You can only update your own units'));
    }
    next(err);
  }
}

export async function deleteUnit(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const unit = await unitService.remove(req.params.id);
    if (!unit) throw new AppError(404, 'Unit not found');
    res.json({ message: 'Unit deleted' });
  } catch (err) {
    next(err);
  }
}
