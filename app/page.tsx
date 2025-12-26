'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, OUTLINE_SIZE, MIN_SIZE, MAX_SIZE, GROWTH_SPEED, TOLERANCE, ANIMATION_INTERVAL, MAX_MISSES, SMALL_SIZE, MEDIUM_SIZE, DIFFICULTY_THRESHOLD, SHAPES } from '@/app/types/game';
import { createAudioContext, playButtonPressSound, playSuccessSound, playMissSound } from '@/app/utils/audio-generator';
import { validateShapeMatch } from '@/app/utils/game-logic';
import { GameHeader } from '@/app/components/GameHeader';
import { GameBoard } from '@/app/components/GameBoard';
import { GameOverScreen } from '@/app/components/GameOverScreen';
import { GameInstructions } from '@/app/components/GameInstructions';

export default function Home() {
  const getRandomShapeFromAvailable = useCallback((available: typeof SHAPES) => {
    return available[Math.floor(Math.random() * available.length)];
  }, []);

  const getDynamicGrowthSpeed = useCallback((score: number): number => {
    // Base speed is GROWTH_SPEED, increases faster with score
    // Formula: base + (score / 8) * 1.0
    // Score 0: 2, Score 8: 3, Score 16: 4, Score 24: 5, etc.
    return GROWTH_SPEED + (score / 8) * 1.0;
  }, []);

  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    misses: 0,
    gameOver: false,
    currentShape: 'circle',
    shapeSize: MIN_SIZE,
    isGrowing: true,
    outlineSize: MAX_SIZE,
    availableShapes: [...SHAPES]
  });

  const audioContextRef = useRef<AudioContext | null>(null);

  const getRandomOutlineSize = useCallback((score: number): number => {
    if (score < DIFFICULTY_THRESHOLD) {
      return MAX_SIZE;
    }
    // For difficulty level 2+, randomly pick from small, medium, or large
    const sizes = [SMALL_SIZE, MEDIUM_SIZE, MAX_SIZE];
    return sizes[Math.floor(Math.random() * sizes.length)];
  }, []);

  useEffect(() => {
    audioContextRef.current = createAudioContext();
  }, []);

  const handleSpacePress = useCallback(() => {
    if (gameState.gameOver) return;

    playButtonPressSound(audioContextRef.current);

    const isValidMatch = validateShapeMatch(gameState.shapeSize, gameState.outlineSize, TOLERANCE);

    if (isValidMatch) {
      playSuccessSound(audioContextRef.current);
      const newScore = gameState.score + 1;
      const newOutlineSize = getRandomOutlineSize(newScore);
      
      // Remove current shape from available shapes
      let newAvailable = gameState.availableShapes.filter(s => s !== gameState.currentShape);
      
      // If no shapes left, reset the cycle
      if (newAvailable.length === 0) {
        newAvailable = [...SHAPES];
      }
      
      const newShape = getRandomShapeFromAvailable(newAvailable);
      
      setGameState(prev => ({
        ...prev,
        score: newScore,
        currentShape: newShape,
        shapeSize: MIN_SIZE,
        isGrowing: true,
        outlineSize: newOutlineSize,
        availableShapes: newAvailable
      }));
    } else {
      playMissSound(audioContextRef.current);
      const newMisses = gameState.misses + 1;
      
      // Remove current shape from available shapes on miss too
      let newAvailable = gameState.availableShapes.filter(s => s !== gameState.currentShape);
      
      // If no shapes left, reset the cycle
      if (newAvailable.length === 0) {
        newAvailable = [...SHAPES];
      }
      
      const newShape = getRandomShapeFromAvailable(newAvailable);
      
      setGameState(prev => ({
        ...prev,
        misses: newMisses,
        gameOver: newMisses >= MAX_MISSES,
        currentShape: newShape,
        shapeSize: MIN_SIZE,
        isGrowing: true,
        availableShapes: newAvailable
      }));
    }
  }, [gameState.shapeSize, gameState.misses, gameState.gameOver, gameState.outlineSize, gameState.currentShape, gameState.availableShapes, getRandomOutlineSize, getRandomShapeFromAvailable]);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        event.preventDefault();
        handleSpacePress();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleSpacePress]);

  useEffect(() => {
    if (gameState.gameOver) return;

    const dynamicSpeed = getDynamicGrowthSpeed(gameState.score);

    const interval = setInterval(() => {
      setGameState(prev => {
        let newSize = prev.shapeSize;
        let newIsGrowing = prev.isGrowing;

        if (prev.isGrowing) {
          newSize += dynamicSpeed;
          if (newSize >= MAX_SIZE) {
            newSize = MAX_SIZE;
            newIsGrowing = false;
          }
        } else {
          newSize -= dynamicSpeed;
          if (newSize <= MIN_SIZE) {
            newSize = MIN_SIZE;
            newIsGrowing = true;
          }
        }

        return {
          ...prev,
          shapeSize: newSize,
          isGrowing: newIsGrowing
        };
      });
    }, ANIMATION_INTERVAL);

    return () => clearInterval(interval);
  }, [gameState.gameOver, gameState.score, getDynamicGrowthSpeed]);

  const resetGame = useCallback(() => {
    setGameState({
      score: 0,
      misses: 0,
      gameOver: false,
      currentShape: 'circle',
      shapeSize: MIN_SIZE,
      isGrowing: true,
      outlineSize: MAX_SIZE,
      availableShapes: [...SHAPES]
    });
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#111827',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <style>{`
        @keyframes spin3d {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(360deg); }
        }
        @keyframes spin3dReverse {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(-360deg); }
        }
      `}</style>
      
      <GameHeader score={gameState.score} misses={gameState.misses} />

      {!gameState.gameOver ? (
        <GameBoard 
          currentShape={gameState.currentShape}
          shapeSize={gameState.shapeSize}
          outlineSize={gameState.outlineSize}
          score={gameState.score}
        />
      ) : (
        <GameOverScreen score={gameState.score} onReset={resetGame} />
      )}

      <GameInstructions />
    </div>
  );
}
