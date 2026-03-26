import { useState, useEffect, useCallback } from 'react';
import keyPressSound from '../assets/key_press.mp3';

// Mix a hex color toward another by amount (0–1)
function mixColor(hex, target, amount) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const tr = parseInt(target.slice(1, 3), 16);
  const tg = parseInt(target.slice(3, 5), 16);
  const tb = parseInt(target.slice(5, 7), 16);
  const mr = Math.round(r + (tr - r) * amount);
  const mg = Math.round(g + (tg - g) * amount);
  const mb = Math.round(b + (tb - b) * amount);
  return `rgb(${mr},${mg},${mb})`;
}

function playKeySound() {
  const audio = new Audio(keyPressSound);
  audio.volume = 0.4;
  audio.play();
}

export function DPadButton({ direction, onClick, disabled, accentColor, isDark, forcePressed }) {
  const [pressed, setPressed] = useState(false);
  const isActive = pressed || forcePressed;

  const isLeft = direction === 'left';
  const glyph = isLeft ? '◄' : '►';

  // Derive keycap colors from accent
  const outerBorder = isDark ? '#000000' : '#333333';
  const face = accentColor;
  const highlight = mixColor(accentColor, '#ffffff', 0.35);
  const shadow = mixColor(accentColor, '#000000', 0.35);

  const handlePointerDown = () => {
    if (disabled) return;
    setPressed(true);
    playKeySound();
  };

  const handlePointerUp = () => {
    if (disabled) return;
    setPressed(false);
    if (onClick) onClick();
  };

  const handlePointerLeave = () => {
    setPressed(false);
  };

  // Unpressed: highlight on top/left, shadow on bottom/right, depth shadow below
  const normalShadow = [
    `inset 0 3px 0 ${highlight}`,
    `inset 3px 0 0 ${highlight}`,
    `inset 0 -3px 0 ${shadow}`,
    `inset -3px 0 0 ${shadow}`,
    `0 3px 0 ${outerBorder}`,
    `0 4px 3px rgba(0,0,0,0.2)`,
  ].join(', ');

  // Pressed: shadows flip (light on bottom, shadow on top), depth shrinks
  const pressedShadow = [
    `inset 0 2px 0 ${shadow}`,
    `inset 2px 0 0 ${shadow}`,
    `inset 0 -1px 0 ${highlight}`,
    `inset -1px 0 0 ${highlight}`,
    `0 1px 0 ${outerBorder}`,
  ].join(', ');

  return (
    <button
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      disabled={disabled}
      className="font-pixel select-none outline-none flex items-center justify-center"
      style={{
        width: '52px',
        height: '48px',
        backgroundColor: face,
        border: `3px solid ${outerBorder}`,
        color: '#ffffff',
        fontSize: '18px',
        lineHeight: 1,
        paddingBottom: '3px',
        textShadow: '1px 1px 0 rgba(0,0,0,0.3)',
        opacity: disabled ? 0.25 : 1,
        cursor: disabled ? 'default' : 'pointer',
        boxShadow: disabled ? `inset 0 2px 0 ${highlight}, inset 2px 0 0 ${highlight}, inset 0 -2px 0 ${shadow}, inset -2px 0 0 ${shadow}` : (isActive ? pressedShadow : normalShadow),
        transform: isActive ? 'translateY(3px)' : 'translateY(0)',
        transition: isActive ? 'all 50ms ease' : 'all 120ms ease-out',
        imageRendering: 'pixelated',
      }}
    >
      {glyph}
    </button>
  );
}

export default function DPadNav({ onLeft, onRight, accentColor, isDark, currentLabel }) {
  const [leftPressed, setLeftPressed] = useState(false);
  const [rightPressed, setRightPressed] = useState(false);

  const handleArrowKey = useCallback((e) => {
    if (e.key === 'ArrowLeft' && onLeft) {
      setLeftPressed(true);
      playKeySound();
      setTimeout(() => {
        setLeftPressed(false);
        onLeft();
      }, 150);
    }
    if (e.key === 'ArrowRight' && onRight) {
      setRightPressed(true);
      playKeySound();
      setTimeout(() => {
        setRightPressed(false);
        onRight();
      }, 150);
    }
  }, [onLeft, onRight]);

  useEffect(() => {
    window.addEventListener('keydown', handleArrowKey);
    return () => window.removeEventListener('keydown', handleArrowKey);
  }, [handleArrowKey]);

  const labelColor = isDark ? '#ffffff' : '#000000';

  return (
    <div className="flex items-center gap-5 mt-8">
      <DPadButton
        direction="left"
        onClick={onLeft}
        disabled={!onLeft}
        accentColor={accentColor}
        isDark={isDark}
        forcePressed={leftPressed}
      />
      {currentLabel && (
        <span
          className="font-pixel text-[8px] md:text-[10px] min-w-[80px] text-center"
          style={{ color: labelColor }}
        >
          {currentLabel}
        </span>
      )}
      <DPadButton
        direction="right"
        onClick={onRight}
        disabled={!onRight}
        accentColor={accentColor}
        isDark={isDark}
        forcePressed={rightPressed}
      />
    </div>
  );
}
