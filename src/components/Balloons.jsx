import { useEffect, useState } from "react";
import balloonRed from "../assets/baloon.red.png";
import balloonBlue from "../assets/baloon-blue.png";
import balloonPink from "../assets/baloon-pink.png";
import balloonYellow from "../assets/baloon-yellow.png";

export default function Balloons({ active }) {
  const [balloons, setBalloons] = useState([]);

  useEffect(() => {
    if (!active) return;

    const MAX_BALLOONS = 60;

    const interval = setInterval(() => {
      setBalloons(prev => {
        const next = [
          ...prev,
          {
            id: Math.random(),
            img: [balloonRed, balloonBlue, balloonPink, balloonYellow][
              Math.floor(Math.random() * 4)
            ],
            left: Math.random() * 90,
            size: 80 + Math.random() * 40,
            floatTime: 8 + Math.random() * 4,
          },
        ];

        // limit balloon count
        if (next.length > MAX_BALLOONS) next.shift();

        return next;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [active]);

  const handleEnd = id => {
    setBalloons(prev => prev.filter(b => b.id !== id));
  };

  return (
    <>
      {balloons.map(b => (
        <img
          key={b.id}
          src={b.img}
          onAnimationEnd={() => handleEnd(b.id)}
          style={{
            position: "fixed",
            bottom: "-150px",
            left: `${b.left}%`,
            width: `${b.size}px`,
            animation: `balloon-float ${b.floatTime}s linear forwards`,
            zIndex: 25,
            pointerEvents: "none",
          }}
        />
      ))}

      <style>
        {`
          @keyframes balloon-float {
            0%   { transform: translateY(0) rotate(-6deg); opacity: 1; }
            50%  { transform: translateY(-50vh) rotate(4deg); }
            100% { transform: translateY(-120vh) rotate(-6deg); opacity: 0; }
          }
        `}
      </style>
    </>
  );
}
