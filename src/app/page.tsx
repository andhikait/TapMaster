'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Target } from '@/components/game/Target';
import { Scoreboard } from '@/components/game/Scoreboard';
import { GameOverDialog } from '@/components/game/GameOverDialog';
import { adjustDifficulty } from '@/ai/flows/adjust-difficulty-dynamically';
import { useToast } from "@/hooks/use-toast";
import { Hand } from 'lucide-react';

const GAME_DURATION = 30; // in seconds
const AI_ADJUSTMENT_INTERVAL = 5000; // in milliseconds

type GameState = 'idle' | 'playing' | 'ended';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(GAME_DURATION);
  const [gameLevel, setGameLevel] = useState(1);
  const [targetKey, setTargetKey] = useState(0);
  const { toast } = useToast();

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  const targetPosition = useMemo(() => {
    if (!isClient) return { top: '50%', left: '50%' };
    return {
      top: `${Math.random() * 80 + 10}%`,
      left: `${Math.random() * 80 + 10}%`,
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetKey, isClient]);


  const moveTarget = useCallback(() => {
    setTargetKey(prevKey => prevKey + 1);
  }, []);

  // Game Timer
  useEffect(() => {
    if (gameState !== 'playing') return;

    if (timeRemaining <= 0) {
      setGameState('ended');
      return;
    }

    const timer = setInterval(() => {
      setTimeRemaining(prevTime => Math.max(0, prevTime - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, timeRemaining]);

  // Target spawn interval based on game level
  useEffect(() => {
    if (gameState !== 'playing') return;

    const interval = Math.max(200, 2000 / gameLevel);
    const targetTimer = setInterval(() => {
      moveTarget();
    }, interval);

    return () => clearInterval(targetTimer);
  }, [gameState, gameLevel, moveTarget]);

  // AI Difficulty Adjustment
  useEffect(() => {
    if (gameState !== 'playing') return;

    const adjustmentTimer = setInterval(async () => {
      try {
        const { newGameLevel, reason } = await adjustDifficulty({ currentScore: score, gameLevel });
        if (newGameLevel !== gameLevel) {
          setGameLevel(newGameLevel);
          toast({
            title: "Difficulty Change!",
            description: reason,
          });
        }
      } catch (error) {
        console.error("Failed to adjust difficulty:", error);
      }
    }, AI_ADJUSTMENT_INTERVAL);

    return () => clearInterval(adjustmentTimer);
  }, [gameState, score, gameLevel, toast]);


  const handleStartGame = () => {
    setScore(0);
    setTimeRemaining(GAME_DURATION);
    setGameLevel(1);
    setGameState('playing');
    moveTarget();
  };

  const handleRestartGame = () => {
    setGameState('idle');
  };

  const handleTargetClick = useCallback(() => {
    if (gameState !== 'playing') return;
    setScore(prevScore => prevScore + 10);
    moveTarget();
  }, [gameState, moveTarget]);

  return (
    <main className="relative flex h-screen w-screen flex-col items-center justify-center overflow-hidden">
      {gameState === 'idle' && (
        <div className="flex flex-col items-center gap-8 text-center">
          <h1 className="text-6xl font-extrabold tracking-tight text-primary-foreground drop-shadow-lg">
            TapMaster
          </h1>
          <p className="max-w-md text-lg text-muted-foreground">
            Tap the targets as fast as you can before time runs out. The game gets harder as you score more!
          </p>
          <Button onClick={handleStartGame} size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-2xl font-bold py-8 px-12 rounded-2xl shadow-xl transform hover:scale-105 transition-transform">
            <Hand className="mr-4" />
            Start Game
          </Button>
        </div>
      )}

      {gameState === 'playing' && (
        <>
          <Scoreboard score={score} timeRemaining={timeRemaining} />
          <Target key={targetKey} onClick={handleTargetClick} position={targetPosition} />
        </>
      )}

      <GameOverDialog
        score={score}
        onRestart={handleRestartGame}
        open={gameState === 'ended'}
      />
    </main>
  );
}
