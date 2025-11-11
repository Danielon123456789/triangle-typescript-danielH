import { expect, test } from '@jest/globals';
import { TriangleDto } from '../../../type/dto/triangle.dto';
import typeService from '../../../type/services/type.service';

// Caso parametrizado para los tres tipos de triángulo (punto extra)
test.each([
  [{ sideA: 3, sideB: 3, sideC: 3 }, 'EQUILATERAL'],
  [{ sideA: 2, sideB: 2, sideC: 1 }, 'ISOSCELES'],
  [{ sideA: 3, sideB: 4, sideC: 5 }, 'SCALENE'],
])('should return %s as %s', async (triangleDto: TriangleDto, expected) => {
  const triangleType = await typeService.getTriangleType(triangleDto);
  expect(triangleType).toBe(expected);
});
