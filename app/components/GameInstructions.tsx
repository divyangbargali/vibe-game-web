import { MAX_MISSES } from '@/app/types/game';

export function GameInstructions() {
  return (
    <div style={{ marginTop: '2rem', textAlign: 'center', color: '#9CA3AF' }}>
      <p>Press SPACE when the shape matches the outline!</p>
      <p>Get it right to score points. Miss {MAX_MISSES} times and it's game over!</p>
    </div>
  );
}
