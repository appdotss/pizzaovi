import { useEffect, useRef } from "react";

type UseTimeoutFn = (callback: () => void, delay?: number) => void;

export const useTimeout: UseTimeoutFn = (callback, delay) => {
  const savedCallback = useRef<() => void>(null);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === undefined || delay === null) return;

    const handler = () => savedCallback.current?.();

    const timer = setTimeout(handler, delay);

    return () => clearTimeout(timer);
  }, [delay]);
};
