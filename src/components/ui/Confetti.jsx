import { useEffect, useState } from "react";

const CONFETTI_COLORS = [
  "#10b981", // emerald
  "#f59e0b", // amber
  "#3b82f6", // blue
  "#ec4899", // pink
  "#8b5cf6", // violet
];

const ConfettiPiece = ({ color, delay, left }) => (
  <div
    className="absolute w-3 h-3 animate-confetti"
    style={{
      backgroundColor: color,
      left: `${left}%`,
      animationDelay: `${delay}ms`,
      borderRadius: Math.random() > 0.5 ? "50%" : "0",
    }}
  />
);

export const Confetti = ({ show }) => {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (show) {
      const newPieces = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        delay: Math.random() * 500,
        left: Math.random() * 100,
      }));
      setPieces(newPieces);
    } else {
      setPieces([]);
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {pieces.map((piece) => (
        <ConfettiPiece key={piece.id} {...piece} />
      ))}
    </div>
  );
};

export const CelebrationBanner = ({ show, message = "BRAVO !" }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-50">
      <div className="bg-white px-8 py-4 rounded-full shadow-2xl border-2 border-emerald-500 animate-bounce-in">
        <span className="text-emerald-600 font-black text-xl">{message}</span>
      </div>
    </div>
  );
};
