import { Request, Response, NextFunction } from 'express';
import * as unitService from '../services/unit.service';
import { createUnitSchema, updateUnitSchema } from '../schemas/unit.schema';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const units = await unitService.getAll();
    res.status(200).json(units);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const unit = await unitService.getById(req.params.id);
    res.status(200).json(unit);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = createUnitSchema.parse(req.body);
    const unit = await unitService.create(dto);
    res.status(201).json(unit);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = updateUnitSchema.parse(req.body);
    const unit = await unitService.update(req.params.id, dto);
    res.status(200).json(unit);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await unitService.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
