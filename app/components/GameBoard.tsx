import { ShapeType } from '@/app/types/game';
import { renderShape } from '@/app/utils/shape-renderer';

interface GameBoardProps {
  currentShape: ShapeType;
  shapeSize: number;
  outlineSize: number;
  score: number;
}

export function GameBoard({ currentShape, shapeSize, outlineSize, score }: GameBoardProps) {
  const renderOutline = () => {
    return renderShape({ size: outlineSize, shape: currentShape, isOutline: true });
  };

  const renderAnimatedShape = () => {
    return renderShape({ size: shapeSize, shape: currentShape, isOutline: false });
  };

  const shapeDisplayName = currentShape.charAt(0).toUpperCase() + currentShape.slice(1);

  return (
    <div style={{
      backgroundColor: '#1F2937',
      padding: '2rem',
      borderRadius: '1rem',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
      animation: score >= 15 
        ? 'spin3dReverse 4s linear infinite' 
        : score >= 8 
        ? 'spin3d 4s linear infinite' 
        : 'none',
      perspective: '1000px'
    }}>
      <div style={{ 
        position: 'relative', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        width: '200px', 
        height: '200px' 
      }}>
        <div style={{ position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {renderOutline()}
        </div>
        
        <div style={{ position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {renderAnimatedShape()}
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '1.5rem', fontWeight: 'bold', color: '#60A5FA' }}>
        {shapeDisplayName}
      </div>
    </div>
  );
}
