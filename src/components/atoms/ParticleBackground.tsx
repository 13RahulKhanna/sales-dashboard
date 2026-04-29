import { CSSProperties } from "react";

const PARTICLES = [
  { size: 12, left: "6%", duration: 20, delay: -2 },
  { size: 18, left: "16%", duration: 24, delay: -10 },
  { size: 14, left: "28%", duration: 19, delay: -6 },
  { size: 10, left: "40%", duration: 22, delay: -3 },
  { size: 20, left: "52%", duration: 25, delay: -14 },
  { size: 13, left: "63%", duration: 18, delay: -8 },
  { size: 16, left: "74%", duration: 21, delay: -11 },
  { size: 9, left: "84%", duration: 23, delay: -4 },
  { size: 19, left: "92%", duration: 26, delay: -12 },
];

export default function ParticleBackground() {
  return (
    <div className="particles" aria-hidden="true">
      {PARTICLES.map((particle, index) => (
        <span
          key={`${particle.left}-${index}`}
          className="particle"
          style={
            {
              "--particle-size": `${particle.size}px`,
              "--particle-left": particle.left,
              "--particle-duration": `${particle.duration}s`,
              "--particle-delay": `${particle.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
