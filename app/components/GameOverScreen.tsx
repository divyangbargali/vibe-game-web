interface GameOverScreenProps {
  score: number;
  onReset: () => void;
}

export function GameOverScreen({ score, onReset }: GameOverScreenProps) {
  return (
    <div style={{ textAlign: 'center' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem', color: '#EF4444' }}>Game Over!</h2>
      <p style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Final Score: {score}</p>
      <button 
        onClick={onReset}
        style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: '#2563EB',
          color: 'white',
          border: 'none',
          borderRadius: '0.5rem',
          fontSize: '1.125rem',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'background-color 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#1D4ED8'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#2563EB'}
      >
        Play Again
      </button>
    </div>
  );
}
