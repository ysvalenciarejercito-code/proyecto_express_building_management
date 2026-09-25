import { Request, Response, NextFunction } from 'express';
import * as maintenanceService from '../services/maintenance.service';
import {
  createMaintenanceSchema,
  updateMaintenanceSchema,
} from '../schemas/maintenance.schema';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const records = await maintenanceService.getAll();
    res.status(200).json(records);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const record = await maintenanceService.getById(req.params.id);
    res.status(200).json(record);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = createMaintenanceSchema.parse(req.body);
    const userId = req.user!.sub;
    const record = await maintenanceService.create(dto, userId);
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = updateMaintenanceSchema.parse(req.body);
    const record = await maintenanceService.update(req.params.id, dto);
    res.status(200).json(record);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await maintenanceService.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
