import { Request, Response, NextFunction } from 'express';
import * as ownerService from '../services/owner.service';
import { createOwnerSchema, updateOwnerSchema } from '../schemas/owner.schema';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const owners = await ownerService.getAll();
    res.status(200).json(owners);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const owner = await ownerService.getById(req.params.id);
    res.status(200).json(owner);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = createOwnerSchema.parse(req.body);
    const owner = await ownerService.create(dto);
    res.status(201).json(owner);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = updateOwnerSchema.parse(req.body);
    const owner = await ownerService.update(req.params.id, dto);
    res.status(200).json(owner);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await ownerService.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
