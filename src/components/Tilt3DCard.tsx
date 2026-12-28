import { useRef, type MouseEvent, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { cn } from '../lib/utils.ts';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

/**
 * Shared GPU-accelerated 3D tilt container with cursor-tracking electric-lime specular spotlight.
 */
export function Tilt3DCard({
  children,
  className,
  maxTilt = 8,
  glowColor = 'rgba(77,255,20,0.16)',
}: Tilt3DCardProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glowOpacity = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.45 };
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-maxTilt, maxTilt]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [maxTilt, -maxTilt]), springConfig);
  const smoothGlowOpacity = useSpring(glowOpacity, { stiffness: 180, damping: 24 });

  const spotlight = useMotionTemplate`radial-gradient(400px circle at ${glowX}% ${glowY}%, ${glowColor}, transparent 65%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    mouseX.set(px);
    mouseY.set(py);
    glowX.set(px * 100);
    glowY.set(py * 100);
    glowOpacity.set(1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    glowOpacity.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={cn(
          'relative h-full will-change-transform transition-[border-color,box-shadow] duration-300',
          className
        )}
      >
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{
              background: spotlight,
              opacity: smoothGlowOpacity,
            }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] z-0"
          />
        )}
        <div
          className="relative z-10 h-full"
          style={prefersReduced ? undefined : { transformStyle: 'preserve-3d' }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
