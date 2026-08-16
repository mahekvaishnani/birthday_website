import React, { useRef, useEffect, useState } from 'react';
import './ScratchCard.css';

export default function ScratchCard({ onComplete, children }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isScratched, setIsScratched] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const container = containerRef.current;
    
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;

    // Gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#ff4b72');
    gradient.addColorStop(0.5, '#f000ff');
    gradient.addColorStop(1, '#8e2de2');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Diagonal stripes
    ctx.lineWidth = 30;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    for (let i = -canvas.width; i < canvas.width * 2; i += 60) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + canvas.height * 2, canvas.height * 2);
      ctx.stroke();
    }
    
    // Text
    ctx.font = 'bold 30px Poppins, sans-serif';
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Tap to reveal 🪙', canvas.width / 2, canvas.height / 2 - 15);
    ctx.font = '14px Poppins, sans-serif';
    ctx.fillText('watch the magic happen!', canvas.width / 2, canvas.height / 2 + 25);

    const handleTap = (e) => {
      if (isScratched) return;
      setIsScratched(true);
      if (e.cancelable) e.preventDefault();

      let progress = 0;
      
      // Automated Magical Scratch Animation
      const animateScratch = () => {
        progress += 0.03;
        
        ctx.globalCompositeOperation = 'destination-out';
        
        // Random bursts of scratching
        for(let i = 0; i < 8; i++) {
          ctx.beginPath();
          const x = Math.random() * canvas.width;
          const y = Math.random() * canvas.height;
          ctx.arc(x, y, 45 + Math.random() * 30, 0, Math.PI * 2);
          ctx.fill();
        }
        
        if (progress < 1) {
          requestAnimationFrame(animateScratch);
        } else {
          canvas.style.transition = 'opacity 1.2s ease-out, transform 1.2s ease-out';
          canvas.style.opacity = '0';
          canvas.style.transform = 'scale(1.05)';
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 1200);
        }
      };
      
      // Start the animation
      requestAnimationFrame(animateScratch);
    };

    canvas.addEventListener('mousedown', handleTap);
    canvas.addEventListener('touchstart', handleTap, { passive: false });

    return () => {
      canvas.removeEventListener('mousedown', handleTap);
      canvas.removeEventListener('touchstart', handleTap);
    };
  }, [isScratched, onComplete]);

  return (
    <div className="scratch-container" ref={containerRef}>
      <div className="scratch-content">
        {children}
      </div>
      <canvas ref={canvasRef} className="scratch-canvas" style={{ cursor: 'pointer' }} />
    </div>
  );
}
