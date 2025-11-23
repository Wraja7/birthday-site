import React, { useState } from "react";

export default function GiftBox({ onOpen }) {
  const [opened, setOpened] = useState(false);

  function handleClick() {
    if (opened) return;
    setOpened(true);

    if (onOpen) onOpen();

    setTimeout(() => setOpened(false), 2800);
  }

  return (
    <div className="relative flex items-center justify-center select-none">
      
      {/* Floating hearts when opened */}
      {opened && (
        <>
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-4xl animate-heartUp">❤️</span>
          <span className="absolute -top-2 right-10 text-3xl animate-heartUpSlow">💖</span>
          <span className="absolute -top-2 left-10 text-3xl animate-heartUpSlow">💗</span>
        </>
      )}

      {/* Sparkle burst */}
      {opened && (
        <div className="absolute inset-0 flex items-center justify-center text-6xl pointer-events-none animate-burst">
          ✨
        </div>
      )}

      {/* Actual Gift */}
      <div
        onClick={handleClick}
        className={`
          text-[6rem] md:text-[8rem] cursor-pointer 
          transition-all duration-300 
          ${opened ? "scale-125 rotate-12" : "hover:scale-110"}
          drop-shadow-xl
        `}
      >
        🎁
      </div>
    </div>
  );
}



