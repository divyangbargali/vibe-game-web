import { MAX_MISSES } from '@/app/types/game';

interface GameHeaderProps {
  score: number;
  misses: number;
}

export function GameHeader({ score, misses }: GameHeaderProps) {
  return (
    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Shape Match Game</h1>
      <div style={{ display: 'flex', gap: '2rem', fontSize: '1.25rem' }}>
        <div>Score: {score}</div>
        <div>Misses: {misses}/{MAX_MISSES}</div>
      </div>
    </div>
  );
}
