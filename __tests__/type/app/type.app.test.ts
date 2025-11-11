import request from 'supertest';
import express from 'express';
import { TypeRoutes } from '../../../type/type.routes.config';

describe('App main tests', () => {
  const app = express();
  app.use(express.json());
  new TypeRoutes(app);

  app.get('/', (req, res) => {
    res.status(200).send('Server running at http://localhost:3000');
  });

  test('GET / should return server message', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Server running');
  });
});
