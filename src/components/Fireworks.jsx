import { useEffect, useRef } from "react";

export default function Fireworks({ active }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!active) return;

    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.top = 0;
    canvas.style.left = 0;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = 60;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    let particles = [];
    let anim;

    function spawnBurst(x, y) {
      const colors = ["#ff6bcb", "#ffd166", "#8bd3ff", "#a78bfa", "#66d19e", "#ff9f43"];
      for (let i = 0; i < 20; i++) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 6,
          vy: (Math.random() - 0.5) * 6,
          life: 60 + Math.random() * 40,
          color: colors[Math.floor(Math.random() * colors.length)],
          r: 1 + Math.random() * 3,
        });
      }
    }

    // initial bursts
    spawnBurst(w * 0.3, h * 0.4);
    spawnBurst(w * 0.7, h * 0.45);

    function animate() {
      ctx.clearRect(0, 0, w, h);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08; // gravity
        p.life--;
        ctx.globalAlpha = Math.max(0, p.life / 100);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.life <= 0) particles.splice(i, 1);
      }

      // occasionally spawn small bursts
      if (Math.random() < 0.02) spawnBurst(Math.random() * w, Math.random() * h * 0.6);

      anim = requestAnimationFrame(animate);
    }
    animate();

    // stop after 6s
    const stopTimeout = setTimeout(() => {
      cancelAnimationFrame(anim);
      canvas.remove();
    }, 6000);

    return () => {
      clearTimeout(stopTimeout);
      cancelAnimationFrame(anim);
      canvas.remove();
    };
  }, [active]);

  return null;
}

