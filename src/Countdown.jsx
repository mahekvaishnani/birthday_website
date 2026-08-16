import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import "./countdown.css";

const numbers = ["3", "2", "1"];

export default function Countdown({ onComplete }) {
  const [index, setIndex] = useState(0);

  // Countdown Logic
  useEffect(() => {
    if (index >= numbers.length) {
      onComplete && onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, 850);

    return () => clearTimeout(timer);
  }, [index, onComplete]);

  if (index >= numbers.length) return null;

  const confettiColors = ['#ff4b72', '#d4af37', '#48dbfb', '#badc58', '#e056fd'];
  const confettiShapes = ['square', 'circle'];

  return (
    <div className="countdown-container">
      <div className="countdown-heart-bg">
        <Heart fill="rgba(255, 75, 114, 0.2)" stroke="none" />
      </div>
      
      <div className="confetti-container">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className={`confetti ${confettiShapes[i % 2]}`}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
              backgroundColor: confettiColors[Math.floor(Math.random() * confettiColors.length)],
              width: `${Math.random() * 8 + 6}px`,
              height: `${Math.random() * 8 + 6}px`
            }}
          />
        ))}
      </div>

      <h1 key={numbers[index]} className="count-number">
        {numbers[index]}
      </h1>
    </div>
  );
}
