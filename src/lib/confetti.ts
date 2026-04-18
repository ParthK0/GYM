import confetti from 'canvas-confetti';

/** Fire a burst of confetti from both sides */
export function fireConfetti() {
  const duration = 3000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

  function randomInRange(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  const interval: ReturnType<typeof setInterval> = setInterval(() => {
    const timeLeft = animationEnd - Date.now();
    if (timeLeft <= 0) return clearInterval(interval);

    const particleCount = 50 * (timeLeft / duration);

    // Left side
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      colors: ['#8b5cf6', '#ec4899', '#06b6d4', '#fbbf24', '#34d399'],
    });
    // Right side
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      colors: ['#8b5cf6', '#ec4899', '#06b6d4', '#fbbf24', '#34d399'],
    });
  }, 250);
}

/** Fire a smaller celebratory burst (e.g., for a PR) */
export function firePRConfetti() {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#fbbf24', '#f59e0b', '#eab308', '#fcd34d'],
    zIndex: 9999,
  });
}

/** Small pop confetti (for individual set complete) */
export function fireSetConfetti() {
  confetti({
    particleCount: 15,
    spread: 40,
    origin: { y: 0.7, x: 0.5 },
    gravity: 1.2,
    scalar: 0.8,
    colors: ['#8b5cf6', '#a78bfa'],
    zIndex: 9999,
  });
}
