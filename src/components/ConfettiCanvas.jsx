import { useEffect, useState } from "react";

export default function ConfettiCanvas({ active }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!active) return;

    const MAX = 140;
    const emojiSet = ["🎊", "✨", "💖", "🎉", "🎀"];

    const interval = setInterval(() => {
      setItems(prev => {
        const next = [
          ...prev,
          {
            id: Math.random(),
            emoji: emojiSet[Math.floor(Math.random() * emojiSet.length)],
            left: Math.random() * 100,
            size: 18 + Math.random() * 26,
            duration: 3 + Math.random() * 3,
            rotate: Math.random() * 360,
          }
        ];
        if (next.length > MAX) next.splice(0, next.length - MAX);
        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [active]);

  const remove = id => setItems(prev => prev.filter(i => i.id !== id));

  return (
    <>
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-40">
        {items.map(it => (
          <div
            key={it.id}
            style={{
              position: "absolute",
              left: `${it.left}%`,
              top: "-40px",
              fontSize: `${it.size}px`,
              transform: `rotate(${it.rotate}deg)`,
              animation: `confettiFall ${it.duration}s linear forwards`,
              zIndex: 50,
            }}
            onAnimationEnd={() => remove(it.id)}
          >
            {it.emoji}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </>
  );
}

