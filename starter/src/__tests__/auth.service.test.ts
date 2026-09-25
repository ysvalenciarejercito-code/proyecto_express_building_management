// ============================================================
// UNIT TESTS — auth.service.ts
// ============================================================
// Mockeamos users.repository y bcrypt — testeamos la lógica
// pura de registro/login/getMe sin tocar MongoDB.
// ============================================================

jest.mock('../repositories/users.repository.js');
jest.mock('bcrypt');

import bcrypt from 'bcrypt';
import { AppError } from '../errors/AppError.js';
import * as usersRepo from '../repositories/users.repository.js';
import * as authService from '../services/auth.service.js';
import type { IUser } from '../models/user.model.js';

const mockFindByEmail = usersRepo.findUserByEmail as jest.MockedFunction<
  typeof usersRepo.findUserByEmail
>;
const mockCreateUser = usersRepo.createUser as jest.MockedFunction<typeof usersRepo.createUser>;
const mockFindById = usersRepo.findUserById as jest.MockedFunction<typeof usersRepo.findUserById>;
const mockHash = bcrypt.hash as unknown as jest.Mock;
const mockCompare = bcrypt.compare as unknown as jest.Mock;

const userBase = {
  _id: 'user-id-1',
  name: 'Juan',
  email: 'juan@test.com',
  password: 'hashed-password',
  role: 'user',
} as unknown as IUser;

describe('AuthService — Unit Tests', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('register()', () => {
    it('should register a new user and return it without the password', async () => {
      mockFindByEmail.mockResolvedValue(null);
      mockHash.mockResolvedValue('hashed-password');
      mockCreateUser.mockResolvedValue(userBase);

      const result = await authService.register({
        name: 'Juan',
        email: 'juan@test.com',
        password: 'Password1!',
      });

      expect(result).not.toHaveProperty('password');
      expect(mockHash).toHaveBeenCalledWith('Password1!', 12);
    });

    it('should throw AppError 409 if email is already registered', async () => {
      mockFindByEmail.mockResolvedValue(userBase);

      await expect(
        authService.register({ name: 'Juan', email: 'juan@test.com', password: 'Password1!' }),
      ).rejects.toMatchObject({ statusCode: 409 });
      expect(mockCreateUser).not.toHaveBeenCalled();
    });
  });

  describe('login()', () => {
    it('should return an access token with valid credentials', async () => {
      mockFindByEmail.mockResolvedValue(userBase);
      mockCompare.mockResolvedValue(true);

      const result = await authService.login({
        email: 'juan@test.com',
        password: 'Password1!',
      });

      expect(result).toHaveProperty('accessToken');
      expect(typeof result.accessToken).toBe('string');
    });

    it('should throw AppError 401 when the user does not exist', async () => {
      mockFindByEmail.mockResolvedValue(null);

      await expect(
        authService.login({ email: 'ghost@test.com', password: 'whatever' }),
      ).rejects.toBeInstanceOf(AppError);
      await expect(
        authService.login({ email: 'ghost@test.com', password: 'whatever' }),
      ).rejects.toMatchObject({ statusCode: 401 });
    });

    it('should throw AppError 401 when the password does not match', async () => {
      mockFindByEmail.mockResolvedValue(userBase);
      mockCompare.mockResolvedValue(false);

      await expect(
        authService.login({ email: 'juan@test.com', password: 'wrong-password' }),
      ).rejects.toMatchObject({ statusCode: 401 });
    });
  });

  describe('getMe()', () => {
    it('should return the user data without the password', async () => {
      mockFindById.mockResolvedValue(userBase);

      const result = await authService.getMe('user-id-1');

      expect(result).not.toHaveProperty('password');
      expect(result['email']).toBe('juan@test.com');
    });

    it('should throw AppError 404 when the user does not exist', async () => {
      mockFindById.mockResolvedValue(null);

      await expect(authService.getMe('missing-id')).rejects.toMatchObject({
        statusCode: 404,
      });
    });
  });
});
