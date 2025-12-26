export type ShapeType = 
  | 'circle' 
  | 'square' 
  | 'triangle' 
  | 'rectangle' 
  | 'pentagon' 
  | 'hexagon' 
  | 'diamond' 
  | 'heart' 
  | 'cloud' 
  | 'leaf' 
  | 'flower' 
  | 'ring' 
  | 'oval' 
  | 'trapezoid' 
  | 'parallelogram' 
  | 'plus' 
  | 'chevron' 
  | 'arrow';

export interface GameState {
  score: number;
  misses: number;
  gameOver: boolean;
  currentShape: ShapeType;
  shapeSize: number;
  isGrowing: boolean;
  outlineSize: number;
  availableShapes: ShapeType[];
}

export const SHAPES: ShapeType[] = [
  'circle',
  'square',
  'triangle',
  'rectangle',
  'pentagon',
  'hexagon',
  'diamond',
  'heart',
  'cloud',
  'leaf',
  'flower',
  'ring',
  'oval',
  'trapezoid',
  'parallelogram',
  'plus',
  'chevron',
  'arrow'
];

export const SHAPE_COLORS: Record<ShapeType, string> = {
  circle: '#3B82F6',
  square: '#EF4444',
  triangle: '#10B981',
  rectangle: '#F59E0B',
  pentagon: '#8B5CF6',
  hexagon: '#EC4899',
  diamond: '#D946EF',
  heart: '#FB7185',
  cloud: '#E0F2FE',
  leaf: '#10B981',
  flower: '#FF1493',
  ring: '#B45309',
  oval: '#14B8A6',
  trapezoid: '#84CC16',
  parallelogram: '#A78BFA',
  plus: '#FF6B6B',
  chevron: '#40E0D0',
  arrow: '#FA8072'
};

export const ANIMATION_INTERVAL = 50;
export const MIN_SIZE = 20;
export const SMALL_SIZE = 60;
export const MEDIUM_SIZE = 90;
export const MAX_SIZE = 120;
export const OUTLINE_SIZE = MAX_SIZE;
export const GROWTH_SPEED = 2;
export const TOLERANCE = 8;
export const MAX_MISSES = 5;
export const DIFFICULTY_THRESHOLD = 5;

// Audio frequencies
export const BUTTON_PRESS_FREQUENCY = 800;
export const BUTTON_PRESS_DURATION = 0.1;
export const SUCCESS_FREQUENCY = 1200;
export const SUCCESS_DURATION = 0.2;
export const MISS_FREQUENCY = 300;
export const MISS_DURATION = 0.3;
export const AUDIO_GAIN = 0.3;
