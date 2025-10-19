"use client";

interface TargetProps {
  onClick: () => void;
  position: { top: string; left: string };
}

export function Target({ onClick, position }: TargetProps) {
  return (
    <button
      onClick={onClick}
      className="absolute animate-bounce-in focus:outline-none cursor-pointer"
      style={{ ...position, width: '80px', height: '80px' }}
      aria-label="Tap target"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg transition-transform duration-100 ease-in-out active:scale-90 hover:scale-110">
        <circle cx="50" cy="50" r="50" fill="hsl(var(--primary))" />
        <circle cx="50" cy="50" r="35" fill="hsl(var(--accent))" />
        <circle cx="50" cy="50" r="15" fill="hsl(var(--primary))" />
      </svg>
    </button>
  );
}
