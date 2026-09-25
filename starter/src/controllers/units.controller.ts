import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import * as unitsService from '../services/units.service.js';
import { createUnitSchema, updateUnitSchema, unitIdSchema } from '../validators/units.schema.js';

export async function getAllHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const units = await unitsService.getAll();
    res.status(200).json({ data: units, total: units.length });
  } catch (err) {
    next(err);
  }
}

export async function getByIdHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { params } = unitIdSchema.parse({ params: req.params });
    const unit = await unitsService.getById(params.id);
    res.status(200).json({ data: unit });
  } catch (err) {
    if (err instanceof ZodError) return next(err);
    next(err);
  }
}

export async function createHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { body } = createUnitSchema.parse({ body: req.body });
    const user = res.locals['user'] as { sub: string };
    const unit = await unitsService.create(body, user.sub);
    res.status(201).json({ data: unit });
  } catch (err) {
    if (err instanceof ZodError) return next(err);
    next(err);
  }
}

export async function updateHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { params } = unitIdSchema.parse({ params: req.params });
    const { body } = updateUnitSchema.parse({ body: req.body });
    const user = res.locals['user'] as { sub: string; role: string };
    const unit = await unitsService.update(params.id, body, user.sub, user.role);
    res.status(200).json({ data: unit });
  } catch (err) {
    if (err instanceof ZodError) return next(err);
    next(err);
  }
}

export async function deleteHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { params } = unitIdSchema.parse({ params: req.params });
    const user = res.locals['user'] as { sub: string; role: string };
    await unitsService.remove(params.id, user.sub, user.role);
    res.status(204).send();
  } catch (err) {
    if (err instanceof ZodError) return next(err);
    next(err);
  }
}
