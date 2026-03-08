import React, { useEffect, useRef, useState } from 'react';
import { StyleProp, Text, TextStyle } from 'react-native';
import { formatCurrency } from '../utils/format';

export function AnimatedAmount({
  value,
  style,
}: {
  value: number;
  style?: StyleProp<TextStyle>;
}) {
  const frameRef = useRef<number | null>(null);
  const previousRef = useRef(value);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const start = previousRef.current;
    const end = value;
    const duration = 450;
    const startTime = Date.now();

    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      const next = Math.round(start + (end - start) * ratio);
      setDisplayValue(next);
      if (ratio < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    tick();
    previousRef.current = value;

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [value]);

  return <Text style={style}>{formatCurrency(displayValue)}</Text>;
}
