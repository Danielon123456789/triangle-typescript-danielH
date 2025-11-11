import request from 'supertest';
import express from 'express';
import { TypeRoutes } from '../../../type/type.routes.config';

describe('TypeRoutes integration', () => {
  const app = express();
  app.use(express.json());
  new TypeRoutes(app);

  test('POST /type EQUILATERAL', async () => {
    const res = await request(app).post('/type').send({ sideA: 3, sideB: 3, sideC: 3 });
    expect(res.status).toBe(200);
    expect(res.body.type).toBe('EQUILATERAL');
  });

  test('POST /type ISOSCELES', async () => {
    const res = await request(app).post('/type').send({ sideA: 3, sideB: 3, sideC: 4 });
    expect(res.status).toBe(200);
    expect(res.body.type).toBe('ISOSCELES');
  });

  test('POST /type SCALENE', async () => {
    const res = await request(app).post('/type').send({ sideA: 3, sideB: 4, sideC: 5 });
    expect(res.status).toBe(200);
    expect(res.body.type).toBe('SCALENE');
  });

  test('POST /type invalid triangle', async () => {
    const res = await request(app).post('/type').send({ sideA: 1, sideB: 2, sideC: 10 });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Invalid triangle');
  });
});
