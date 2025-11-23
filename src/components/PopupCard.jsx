import React from "react";

export default function PopupCard({ visible, onClose }) {
  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative max-w-xl w-full bg-white rounded-3xl p-8 shadow-2xl animate-popUp">
        <h3 className="text-2xl font-bold text-rose-600">🎉 Surprise!</h3>
        <p className="mt-4 text-gray-700">
          Happy Birthday!! Wishing you the best day — full of fun, cake, and laughter.
          Thank you for being awesome. 🥳🎂
        </p>

        <div className="mt-6 text-right">
          <button onClick={onClose} className="bg-rose-600 text-white px-4 py-2 rounded-full font-semibold shadow">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

