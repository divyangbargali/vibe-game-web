import { ShapeType, SHAPES } from '@/app/types/game';

export const generateRandomShape = (): ShapeType => {
  return SHAPES[Math.floor(Math.random() * SHAPES.length)];
};

export const validateShapeMatch = (shapeSize: number, targetSize: number, tolerance: number): boolean => {
  return Math.abs(shapeSize - targetSize) <= tolerance;
};
