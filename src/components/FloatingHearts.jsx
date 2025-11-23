import { useEffect, useState } from "react";

export default function FloatingHearts({ active }) {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    if (!active) return;

    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev,
        {
          id: Math.random(),
          left: Math.random() * 90,
          size: 18 + Math.random() * 18,
          duration: 4 + Math.random() * 3,
        }
      ]);

      // keep small count
      setHearts(prev => (prev.length > 30 ? prev.slice(prev.length - 30) : prev));
    }, 350);

    return () => clearInterval(interval);
  }, [active]);

  // remove finished hearts by CSS animationend not needed here because we cap count
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {hearts.map(h => (
        <div
          key={h.id}
          style={{
            position: "absolute",
            bottom: "-20px",
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            animation: `heartFloat ${h.duration}s linear forwards`,
            zIndex: 30,
            opacity: 0.95,
          }}
        >
          💖
        </div>
      ))}

      <style>{`
        @keyframes heartFloat {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          60% { opacity: 0.95; }
          100% { transform: translateY(-110vh) scale(1.3); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
