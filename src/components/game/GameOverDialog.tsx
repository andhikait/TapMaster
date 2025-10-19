"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface GameOverDialogProps {
  score: number;
  onRestart: () => void;
  open: boolean;
}

export function GameOverDialog({ score, onRestart, open }: GameOverDialogProps) {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent className="max-w-sm">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-center text-4xl font-bold text-primary-foreground">Game Over!</AlertDialogTitle>
          <AlertDialogDescription className="pt-4 text-center text-lg text-muted-foreground">
            Your final score is:
            <div className="py-4 text-6xl font-bold text-accent">{score}</div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={onRestart} className="w-full text-lg font-semibold bg-accent text-accent-foreground hover:bg-accent/90">
            Play Again
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
