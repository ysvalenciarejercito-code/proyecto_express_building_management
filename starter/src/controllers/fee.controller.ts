import { Request, Response, NextFunction } from 'express';
import * as feeService from '../services/fee.service';
import { createFeeSchema, updateFeeSchema } from '../schemas/fee.schema';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const fees = await feeService.getAll();
    res.status(200).json(fees);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const fee = await feeService.getById(req.params.id);
    res.status(200).json(fee);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = createFeeSchema.parse(req.body);
    const userId = req.user!.sub;
    const fee = await feeService.create(dto, userId);
    res.status(201).json(fee);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = updateFeeSchema.parse(req.body);
    const fee = await feeService.update(req.params.id, dto);
    res.status(200).json(fee);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await feeService.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
