// ============================================================
// UNIT TESTS — units.service.ts
// ============================================================
// Mockeamos units.repository — testeamos SOLO la lógica de
// negocio (nada de MongoDB real aquí).
// ============================================================

jest.mock('../repositories/units.repository.js');

import { AppError } from '../errors/AppError.js';
import * as unitsRepo from '../repositories/units.repository.js';
import * as unitsService from '../services/units.service.js';
import type { IUnit } from '../models/unit.model.js';

const mockFindAll = unitsRepo.findAllUnits as jest.MockedFunction<typeof unitsRepo.findAllUnits>;
const mockFindById = unitsRepo.findUnitById as jest.MockedFunction<typeof unitsRepo.findUnitById>;
const mockFindByNumber = unitsRepo.findUnitByNumber as jest.MockedFunction<
  typeof unitsRepo.findUnitByNumber
>;
const mockCreate = unitsRepo.createUnit as jest.MockedFunction<typeof unitsRepo.createUnit>;
const mockUpdate = unitsRepo.updateUnit as jest.MockedFunction<typeof unitsRepo.updateUnit>;
const mockDelete = unitsRepo.deleteUnit as jest.MockedFunction<typeof unitsRepo.deleteUnit>;

const unitBase = {
  _id: 'unit-id-123',
  number: '101',
  floor: 1,
  type: 'apartment',
  area: 65.5,
  active: true,
  createdBy: 'user-id-abc',
  createdAt: new Date(),
  updatedAt: new Date(),
} as unknown as IUnit;

describe('UnitsService — Unit Tests', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getAll()', () => {
    it('should return all units', async () => {
      mockFindAll.mockResolvedValue([unitBase]);

      const result = await unitsService.getAll();

      expect(result).toEqual([unitBase]);
      expect(mockFindAll).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when no units exist', async () => {
      mockFindAll.mockResolvedValue([]);

      const result = await unitsService.getAll();

      expect(result).toEqual([]);
    });
  });

  describe('getById()', () => {
    it('should return the unit when found', async () => {
      mockFindById.mockResolvedValue(unitBase);

      const result = await unitsService.getById('unit-id-123');

      expect(result).toEqual(unitBase);
      expect(mockFindById).toHaveBeenCalledWith('unit-id-123');
    });

    it('should throw AppError 404 when unit does not exist', async () => {
      mockFindById.mockResolvedValue(null);

      await expect(unitsService.getById('missing-id')).rejects.toBeInstanceOf(AppError);
      await expect(unitsService.getById('missing-id')).rejects.toMatchObject({
        statusCode: 404,
      });
    });
  });

  describe('create()', () => {
    it('should create and return the new unit', async () => {
      mockFindByNumber.mockResolvedValue(null);
      mockCreate.mockResolvedValue(unitBase);

      const dto = { number: '101', floor: 1, type: 'apartment' as const, area: 65.5 };
      const result = await unitsService.create(dto, 'user-id-abc');

      expect(result).toEqual(unitBase);
      expect(mockCreate).toHaveBeenCalledWith(dto, 'user-id-abc');
    });

    it('should throw AppError 409 when unit number already exists', async () => {
      mockFindByNumber.mockResolvedValue(unitBase);

      const dto = { number: '101', floor: 1, type: 'apartment' as const, area: 65.5 };

      await expect(unitsService.create(dto, 'user-id-abc')).rejects.toMatchObject({
        statusCode: 409,
      });
      expect(mockCreate).not.toHaveBeenCalled();
    });
  });

  describe('update()', () => {
    it('should update and return the unit when requester is the owner', async () => {
      mockFindById.mockResolvedValue(unitBase);
      mockUpdate.mockResolvedValue({ ...unitBase, floor: 2 } as IUnit);

      const result = await unitsService.update(
        'unit-id-123',
        { floor: 2 },
        'user-id-abc',
        'user',
      );

      expect(result.floor).toBe(2);
    });

    it('should update the unit when requester is admin (not the owner)', async () => {
      mockFindById.mockResolvedValue(unitBase);
      mockUpdate.mockResolvedValue({ ...unitBase, floor: 3 } as IUnit);

      const result = await unitsService.update(
        'unit-id-123',
        { floor: 3 },
        'another-admin-id',
        'admin',
      );

      expect(result.floor).toBe(3);
    });

    it('should throw AppError 403 when requester is neither owner nor admin', async () => {
      mockFindById.mockResolvedValue(unitBase);

      await expect(
        unitsService.update('unit-id-123', { floor: 2 }, 'someone-else', 'user'),
      ).rejects.toMatchObject({ statusCode: 403 });
      expect(mockUpdate).not.toHaveBeenCalled();
    });

    it('should throw AppError 404 when unit does not exist', async () => {
      mockFindById.mockResolvedValue(null);

      await expect(
        unitsService.update('missing-id', { floor: 2 }, 'user-id-abc', 'user'),
      ).rejects.toMatchObject({ statusCode: 404 });
    });
  });

  describe('remove()', () => {
    it('should delete the unit when requester is the owner', async () => {
      mockFindById.mockResolvedValue(unitBase);
      mockDelete.mockResolvedValue(unitBase);

      await expect(
        unitsService.remove('unit-id-123', 'user-id-abc', 'user'),
      ).resolves.toBeUndefined();
      expect(mockDelete).toHaveBeenCalledWith('unit-id-123');
    });

    it('should delete the unit when requester is admin', async () => {
      mockFindById.mockResolvedValue(unitBase);
      mockDelete.mockResolvedValue(unitBase);

      await expect(
        unitsService.remove('unit-id-123', 'another-admin-id', 'admin'),
      ).resolves.toBeUndefined();
    });

    it('should throw AppError 403 when requester is not owner or admin', async () => {
      mockFindById.mockResolvedValue(unitBase);

      await expect(
        unitsService.remove('unit-id-123', 'someone-else', 'user'),
      ).rejects.toMatchObject({ statusCode: 403 });
      expect(mockDelete).not.toHaveBeenCalled();
    });

    it('should throw AppError 404 when unit does not exist', async () => {
      mockFindById.mockResolvedValue(null);

      await expect(
        unitsService.remove('missing-id', 'user-id-abc', 'user'),
      ).rejects.toMatchObject({ statusCode: 404 });
    });
  });
});
