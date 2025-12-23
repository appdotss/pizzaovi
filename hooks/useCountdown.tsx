import { useEffect, useRef, useState } from "react";

export function useCountdown(minutes: number) {
  const totalSeconds = minutes * 60;

  const startTimeRef = useRef<number | null>(null);

  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);

  if (startTimeRef.current === null) {
    startTimeRef.current = Date.now();
  }

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current!) / 1000);
      const remaining = totalSeconds - elapsed;

      setSecondsLeft(remaining > 0 ? remaining : 0);
    }, 1000);

    return () => clearInterval(interval);
  }, [totalSeconds]);

  return secondsLeft;
}
