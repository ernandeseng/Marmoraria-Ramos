'use client';

import { useState, useEffect, useRef } from 'react';

type AnimatedCounterProps = {
  to: number;
  duration?: number;
};

export default function AnimatedCounter({ to, duration = 1500 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const animationFrameId = useRef<number>();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start: number | null = null;
          const animate = (timestamp: number) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const percentage = Math.min(progress / duration, 1);
            setCount(Math.floor(percentage * to));
            if (progress < duration) {
              animationFrameId.current = requestAnimationFrame(animate);
            }
          };
          animationFrameId.current = requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      observer.disconnect();
    };
  }, [to, duration, isClient]);

  return <span ref={ref}>{isClient ? count.toLocaleString('pt-BR') : count}</span>;
}
