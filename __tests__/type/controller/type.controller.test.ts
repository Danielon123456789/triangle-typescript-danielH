import { jest, test, expect } from '@jest/globals';
import { getMockReq, getMockRes } from '@jest-mock/express';
import typeService from '../../../type/services/type.service';
import typeController from '../../../type/controller/type.controller';
import { TriangleDto } from '../../../type/dto/triangle.dto';

// Mock del servicio completo
jest.mock('../../../type/services/type.service');

// Nota: Jest.mocked() solo funciona si le pasas el tipo explícito
const mockedTypeService = jest.mocked(typeService, { shallow: false });

test('Controller should call service and return SCALENE', async () => {
  // Aquí indicamos explícitamente el tipo de la función mockeada
  mockedTypeService.getTriangleType.mockResolvedValue('SCALENE');

  const triangle: TriangleDto = { sideA: 3, sideB: 4, sideC: 5 };
  const req = getMockReq({ body: triangle });
  const { res } = getMockRes({ status: jest.fn().mockReturnThis() });

  await typeController.getType(req, res);

  expect(res.status).toHaveBeenCalledWith(200);
  expect(res.send).toHaveBeenCalledWith({ type: 'SCALENE' });
});
