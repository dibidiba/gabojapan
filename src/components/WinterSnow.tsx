import type { CSSProperties } from 'react';

interface SnowflakeSpec {
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: number;
  blur: number;
}

const SNOWFLAKES: SnowflakeSpec[] = Array.from({ length: 42 }, (_, i) => {
  const seed = (i * 37 + 13) % 100;
  const size = 4 + (i % 5) * 1.8;
  return {
    left: `${(i * 2.4 + (seed % 5)) % 98}%`,
    size,
    duration: 8 + (i % 7) * 1.4,
    delay: -((i * 1.3) % 12),
    opacity: 0.4 + ((i % 6) * 0.09),
    drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10),
    blur: i % 4 === 0 ? 1 : 0,
  };
});

export function WinterSnow() {
  return (
    <div className="snow-container" aria-hidden="true">
      {SNOWFLAKES.map((flake, i) => (
        <div
          key={i}
          className="snowflake"
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              opacity: flake.opacity,
              filter: flake.blur ? `blur(${flake.blur}px)` : undefined,
              '--snow-drift': `${flake.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
