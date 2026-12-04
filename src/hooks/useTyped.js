import { useEffect, useState } from "react";

// Typing effect that cycles through words. Shows the first word only if motion is reduced.
export default function useTyped(words, speed = 70, pause = 1400) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0, c = 0, deleting = false, timer;
    const tick = () => {
      const word = words[w];
      c += deleting ? -1 : 1;
      setText(word.slice(0, c));
      let delay = deleting ? 35 : speed;
      if (!deleting && c === word.length) { deleting = true; delay = pause; }
      else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; }
      timer = setTimeout(tick, delay);
    };
    setText("");
    timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, []);
  return text;
}
