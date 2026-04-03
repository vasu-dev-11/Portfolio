import { useEffect, useState } from "react";

export function useTypingEffect(phrases, typingSpeed = 120, pauseTime = 1200) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    if (!phrases || phrases.length === 0) return;

    const currentPhrase = phrases[index];

    if (!deleting && subIndex <= currentPhrase.length) {
      setDisplayText(currentPhrase.slice(0, subIndex));
      const timeout = setTimeout(() => setSubIndex((s) => s + 1), typingSpeed);
      return () => clearTimeout(timeout);
    }

    if (!deleting && subIndex > currentPhrase.length) {
      const timeout = setTimeout(() => setDeleting(true), pauseTime);
      return () => clearTimeout(timeout);
    }

    if (deleting && subIndex >= 0) {
      setDisplayText(currentPhrase.slice(0, subIndex));
      const timeout = setTimeout(
        () => setSubIndex((s) => s - 1),
        typingSpeed * 0.6
      );
      return () => clearTimeout(timeout);
    }

    if (deleting && subIndex < 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
      setSubIndex(0);
    }
  }, [phrases, index, subIndex, deleting, typingSpeed, pauseTime]);

  return displayText;
}

