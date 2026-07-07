import { useEffect, useRef, useState } from 'react';

/** Cycles through words with a typing / deleting effect. */
export default function Typewriter({ words, typing = 90, deleting = 45, pause = 1500 }) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('typing'); // typing | pausing | deleting
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    const current = words[index % words.length];

    if (reducedRef.current) {
      setText(current);
      return undefined;
    }

    let timeout;
    if (phase === 'typing') {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typing);
      } else {
        timeout = setTimeout(() => setPhase('deleting'), pause);
      }
    } else if (phase === 'deleting') {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deleting);
      } else {
        setPhase('typing');
        setIndex((i) => (i + 1) % words.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [text, phase, index, words, typing, deleting, pause]);

  return (
    <span className="hero__title-role">
      {text}
      <span className="hero__cursor" aria-hidden="true" />
    </span>
  );
}
