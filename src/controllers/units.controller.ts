// ============================================
// CONTROLLER — Interfaz HTTP
// ============================================
// Reglas de esta capa:
// - Exactamente 3 pasos: extraer → llamar service → responder
// - Sin lógica de negocio (no ifs de dominio, no cálculos)
// - Maneja los 404 cuando el service retorna undefined
// - Siempre usar try/catch y pasar errores a next(err)

import { Request, Response, NextFunction } from 'express';
import * as service from '../services/units.service';
import { CreateUnitDto, UpdateUnitDto, ErrorResponse } from '../types';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer page y limit de req.query (con fallbacks 1 y 10)
    const page = Number(req.query['page']) || 1;
    const limit = Number(req.query['limit']) || 10;

    // Paso 2 — llamar service.findAll
    const result = await service.findAll({ page, limit });

    // Paso 3 — responder
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer id de req.params, parsearlo a número
    const id = Number(req.params['id']);

    // Paso 2 — llamar service.findById
    const unit = await service.findById(id);

    // Paso 3 — si undefined → 404 ErrorResponse; si existe → { data: unit }
    if (!unit) {
      const response: ErrorResponse = { error: 'Not Found', message: `Unit ${id} not found` };
      res.status(404).json(response);
      return;
    }
    res.json({ data: unit });
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer dto del req.body (tipado como CreateUnitDto)
    const dto = req.body as CreateUnitDto;

    // Paso 2 — llamar service.create
    const unit = await service.create(dto);

    // Paso 3 — responder 201
    res.status(201).json({ data: unit });
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer id de params y dto del body (UpdateUnitDto)
    const id = Number(req.params['id']);
    const dto = req.body as UpdateUnitDto;

    // Paso 2 — llamar service.update
    const updated = await service.update(id, dto);

    // Paso 3 — si undefined → 404; si exitoso → { data: updated }
    if (!updated) {
      const response: ErrorResponse = { error: 'Not Found', message: `Unit ${id} not found` };
      res.status(404).json(response);
      return;
    }
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer id de params
    const id = Number(req.params['id']);

    // Paso 2 — llamar service.remove
    const removed = await service.remove(id);

    // Paso 3 — si false → 404; si true → 204
    if (!removed) {
      const response: ErrorResponse = { error: 'Not Found', message: `Unit ${id} not found` };
      res.status(404).json(response);
      return;
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}