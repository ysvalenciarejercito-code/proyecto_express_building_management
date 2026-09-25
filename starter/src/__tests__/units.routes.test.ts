// ============================================================
// INTEGRATION TESTS — units routes
// ============================================================
// Ciclo completo con Supertest + MongoDB Memory Server.
// Aquí SÍ se usa MongoDB real (en memoria) — nada de mocks.
// ============================================================

import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { app } from '../app.js';

describe('Units Routes — Integration Tests', () => {
  let mongod: MongoMemoryServer;
  let userToken: string;
  let otherUserToken: string;
  let adminToken: string;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    await mongoose.connect(mongod.getUri());

    // Usuario normal — será el "dueño" de las unidades que crea
    await request(app)
      .post('/api/v1/auth/register')
      .send({ name: 'User', email: 'user@test.com', password: 'Password1!' });
    const userLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'user@test.com', password: 'Password1!' });
    userToken = userLogin.body.accessToken;

    // Otro usuario — NO es dueño de nada
    await request(app)
      .post('/api/v1/auth/register')
      .send({ name: 'Other', email: 'other@test.com', password: 'Password1!' });
    const otherLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'other@test.com', password: 'Password1!' });
    otherUserToken = otherLogin.body.accessToken;

    // Admin — se registra como user y se promueve directo en la colección
    await request(app)
      .post('/api/v1/auth/register')
      .send({ name: 'Admin', email: 'admin@test.com', password: 'Password1!' });
    await mongoose.connection
      .collection('users')
      .updateOne({ email: 'admin@test.com' }, { $set: { role: 'admin' } });
    const adminLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'admin@test.com', password: 'Password1!' });
    adminToken = adminLogin.body.accessToken;
  }, 30000);

  afterEach(async () => {
    // Solo limpiamos las unidades — conservamos los usuarios de beforeAll
    await mongoose.connection.collection('units').deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongod.stop();
  });

  describe('GET /api/v1/units', () => {
    it('should return 200 and empty array initially', async () => {
      const res = await request(app).get('/api/v1/units');

      expect(res.status).toBe(200);
      expect(res.body.data).toEqual([]);
    });
  });

  describe('POST /api/v1/units', () => {
    it('should return 201 with valid data and token', async () => {
      const res = await request(app)
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ number: '101', floor: 1, type: 'apartment', area: 65.5 });

      expect(res.status).toBe(201);
      expect(res.body.data.number).toBe('101');
    });

    it('should return 401 without token', async () => {
      const res = await request(app)
        .post('/api/v1/units')
        .send({ number: '102', floor: 1, type: 'apartment', area: 60 });

      expect(res.status).toBe(401);
    });

    it('should return 422 with invalid data', async () => {
      const res = await request(app)
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ number: '', floor: 'not-a-number', area: -5 });

      expect(res.status).toBe(422);
    });
  });

  describe('GET /api/v1/units/:id', () => {
    it('should return 200 with existing unit', async () => {
      const created = await request(app)
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ number: '103', floor: 2, type: 'apartment', area: 70 });

      const res = await request(app).get(`/api/v1/units/${created.body.data._id}`);

      expect(res.status).toBe(200);
      expect(res.body.data.number).toBe('103');
    });

    it('should return 404 with non-existent ID', async () => {
      const fakeId = new mongoose.Types.ObjectId().toString();

      const res = await request(app).get(`/api/v1/units/${fakeId}`);

      expect(res.status).toBe(404);
    });
  });

  describe('PUT /api/v1/units/:id', () => {
    it('should return 200 when owner updates', async () => {
      const created = await request(app)
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ number: '104', floor: 3, type: 'apartment', area: 80 });

      const res = await request(app)
        .put(`/api/v1/units/${created.body.data._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ floor: 4 });

      expect(res.status).toBe(200);
      expect(res.body.data.floor).toBe(4);
    });

    it('should return 403 when non-owner tries to update', async () => {
      const created = await request(app)
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ number: '105', floor: 1, type: 'apartment', area: 50 });

      const res = await request(app)
        .put(`/api/v1/units/${created.body.data._id}`)
        .set('Authorization', `Bearer ${otherUserToken}`)
        .send({ floor: 2 });

      expect(res.status).toBe(403);
    });
  });

  describe('DELETE /api/v1/units/:id', () => {
    it('should return 204 when owner deletes', async () => {
      const created = await request(app)
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ number: '106', floor: 1, type: 'parking', area: 12 });

      const res = await request(app)
        .delete(`/api/v1/units/${created.body.data._id}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.status).toBe(204);
    });

    it('should return 403 when non-owner tries to delete', async () => {
      const created = await request(app)
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ number: '107', floor: 1, type: 'storage', area: 8 });

      const res = await request(app)
        .delete(`/api/v1/units/${created.body.data._id}`)
        .set('Authorization', `Bearer ${otherUserToken}`);

      expect(res.status).toBe(403);
    });

    it('should allow admin to delete a unit created by another user', async () => {
      const created = await request(app)
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ number: '108', floor: 1, type: 'storage', area: 8 });

      const res = await request(app)
        .delete(`/api/v1/units/${created.body.data._id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(204);
    });
  });
});
