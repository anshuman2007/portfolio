import { useState, useEffect, useRef, useCallback } from 'react';

const SCRAMBLE_CHARS = '!<>-_\\/[]{}—=+*^?#________';

function randomChar() {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
}

export default function useTextScramble(target, { frameRate = 30 } = {}) {
  const [text, setText] = useState(target);
  const [done, setDone] = useState(false);
  const queueRef = useRef([]);
  const frameRef = useRef(0);
  const rafRef = useRef(null);

  const update = useCallback(() => {
    const queue = queueRef.current;
    let output = '';
    let complete = 0;

    for (let i = 0; i < queue.length; i++) {
      const { to, start, end } = queue[i];
      let { char } = queue[i];

      if (frameRef.current >= end) {
        complete++;
        output += to;
      } else if (frameRef.current >= start) {
        if (Math.random() < 0.28) {
          char = randomChar();
          queue[i].char = char;
        }
        output += char;
      } else {
        output += char;
      }
    }

    setText(output);
    frameRef.current++;

    if (complete === queue.length) {
      setDone(true);
    } else {
      rafRef.current = requestAnimationFrame(update);
    }
  }, []);

  useEffect(() => {
    frameRef.current = 0;
    setDone(false);

    const queue = [];
    for (let i = 0; i < target.length; i++) {
      const to = target[i];
      if (to === ' ') {
        queue.push({ to, char: ' ', start: 0, end: 0 });
      } else {
        const start = Math.floor(Math.random() * 40);
        const end = start + Math.floor(Math.random() * 40);
        queue.push({ to, char: randomChar(), start, end });
      }
    }

    queueRef.current = queue;
    rafRef.current = requestAnimationFrame(update);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, update]);

  return { text, done };
}
