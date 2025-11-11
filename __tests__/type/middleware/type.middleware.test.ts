import { describe, expect, test, jest } from '@jest/globals';
import { TriangleDto } from '../../../type/dto/triangle.dto';
import typeMiddleware from '../../../type/middleware/type.middleware';
import { getMockReq, getMockRes } from '@jest-mock/express';

describe('Middleware validation tests', () => {
  test('should call next if fields are valid', () => {
    const triangleDto: TriangleDto = { sideA: 3, sideB: 3, sideC: 3 };
    const req = getMockReq({ body: triangleDto });
    const { res } = getMockRes({ status: jest.fn().mockReturnThis() });
    const next = jest.fn();

    typeMiddleware.validateTriangleFields(req, res, next);
    expect(next).toBeCalledTimes(1);
  });

  test('should return 400 if fields are missing', () => {
    const req = getMockReq({ body: {} });
    const { res } = getMockRes({ status: jest.fn().mockReturnThis() });
    const next = jest.fn();

    typeMiddleware.validateTriangleFields(req, res, next);
    expect(res.status).toBeCalledWith(400);
    expect(res.send).toBeCalledWith({ error: 'Missing required field' });
  });

  test('should return 400 if body is null', () => {
    const req = getMockReq({ body: null });
    const { res } = getMockRes({ status: jest.fn().mockReturnThis() });
    const next = jest.fn();

    typeMiddleware.validateTriangleFields(req, res, next);
    expect(res.status).toBeCalledWith(400);
    expect(res.send).toBeCalledWith({ error: 'Missing required field' });
  });

  test('should call next for valid triangle', () => {
    const triangleDto: TriangleDto = { sideA: 3, sideB: 4, sideC: 5 };
    const req = getMockReq({ body: triangleDto });
    const { res } = getMockRes({ status: jest.fn().mockReturnThis() });
    const next = jest.fn();

    typeMiddleware.validTriangle(req, res, next);
    expect(next).toBeCalledTimes(1);
  });

  test('should return 400 for invalid triangle', () => {
    const triangleDto: TriangleDto = { sideA: 1, sideB: 2, sideC: 10 };
    const req = getMockReq({ body: triangleDto });
    const { res } = getMockRes({ status: jest.fn().mockReturnThis() });
    const next = jest.fn();

    typeMiddleware.validTriangle(req, res, next);
    expect(res.status).toBeCalledWith(400);
    expect(res.send).toBeCalledWith({ error: 'Invalid triangle' });
  });
});
