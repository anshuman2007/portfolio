import { useState, useRef, useEffect } from 'react';
import fifaCardImage from '../assets/fifa-card.png';

export default function FifaCard() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Fade in animation on mount
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e) => {
    if (!containerRef.current || !isHovering) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    // Calculate rotation based on distance from center
    // Max rotation of 15 degrees
    const maxRotation = 15;
    const rotationY = (mouseX / (rect.width / 2)) * maxRotation;
    const rotationX = -(mouseY / (rect.height / 2)) * maxRotation;
    
    setRotation({
      x: Math.max(-maxRotation, Math.min(maxRotation, rotationX)),
      y: Math.max(-maxRotation, Math.min(maxRotation, rotationY))
    });
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      className="absolute top-20 right-8 md:top-24 md:right-12 z-30"
      style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cardRef}
        className="transition-transform duration-200 ease-out"
        style={{
          transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) ${isVisible ? 'scale(1)' : 'scale(0.9)'}`,
          transformStyle: 'preserve-3d',
          opacity: isVisible ? 1 : 0,
          transition: 'transform 0.2s ease-out, opacity 0.5s ease-out',
        }}
      >
        <img
          src={fifaCardImage}
          alt="FIFA Card - Anshuman Mahalley"
          className="w-64 md:w-80 max-w-full h-auto select-none"
          draggable={false}
          style={{
            display: 'block',
          }}
        />
      </div>
    </div>
  );
}
