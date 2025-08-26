import { useState, useEffect } from 'react';

export const useThrottle = <T>(value: T, limit: number): T => {
  const [throttledValue, setThrottledValue] = useState(value);
  const [lastRan, setLastRan] = useState<Date | null>(null);

  useEffect(() => {
    if (!lastRan || (new Date().getTime() - lastRan.getTime()) >= limit) {
      setThrottledValue(value);
      setLastRan(new Date());
    } else {
      const handler = setTimeout(() => {
        setThrottledValue(value);
        setLastRan(new Date());
      }, limit - (new Date().getTime() - lastRan.getTime()));

      return () => clearTimeout(handler);
    }
  }, [value, limit, lastRan]);

  return throttledValue;
};