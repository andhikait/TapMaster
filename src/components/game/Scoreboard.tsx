"use client"

import { Timer, Trophy } from "lucide-react";

interface ScoreboardProps {
  score: number;
  timeRemaining: number;
}

export function Scoreboard({ score, timeRemaining }: ScoreboardProps) {
  const timeColorClass = timeRemaining <= 5 ? 'bg-destructive text-destructive-foreground' : 'bg-primary text-primary-foreground';
  const timePulseClass = timeRemaining <= 5 ? 'animate-pulse' : '';

  return (
    <div className="fixed top-0 left-0 right-0 z-10 flex justify-between items-center p-4 sm:p-6 bg-transparent">
      <div className="flex items-center gap-2 text-2xl font-bold text-accent-foreground bg-accent px-4 py-2 rounded-lg shadow-md">
        <Trophy className="h-6 w-6" />
        <span>{score}</span>
      </div>
      <div className={`flex items-center gap-2 text-2xl font-bold px-4 py-2 rounded-lg shadow-md transition-colors duration-300 ${timeColorClass} ${timePulseClass}`}>
        <Timer className="h-6 w-6" />
        <span>{timeRemaining}</span>
      </div>
    </div>
  )
}
