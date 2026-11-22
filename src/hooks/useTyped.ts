import { useEffect, useState } from 'react';

export function useTyped(words: string[], typeMs = 70, deleteMs = 35, pauseMs = 1600) {
  const [text, setText] = useState('');

  useEffect(() => {
    let w = 0;
    let c = 0;
    let deleting = false;
    let timer: number;

    const tick = () => {
      const word = words[w];
      setText(word.slice(0, c));
      if (!deleting && c === word.length) {
        deleting = true;
        timer = window.setTimeout(tick, pauseMs);
        return;
      }
      if (deleting && c === 0) {
        deleting = false;
        w = (w + 1) % words.length;
      }
      c += deleting ? -1 : 1;
      timer = window.setTimeout(tick, deleting ? deleteMs : typeMs);
    };

    tick();
    return () => window.clearTimeout(timer);
  }, [words, typeMs, deleteMs, pauseMs]);

  return text;
}
