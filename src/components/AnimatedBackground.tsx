import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  animate,
} from "framer-motion";
import { useEffect } from "react";

export default function AnimatedBackground() {
  const t = useMotionValue(0);
  const smooth = useSpring(t, { mass: 1, stiffness: 50, damping: 20 });
  const x = useTransform(smooth, (v) => Math.sin(v) * 40);
  const y = useTransform(smooth, (v) => Math.cos(v) * 40);

  useEffect(() => {
    const controls = animate(t, 2 * Math.PI, {
      duration: 12,
      repeat: Infinity,
      ease: "linear",
    });
    return () => controls.stop();
  }, [t]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        style={{ x, y }}
        className="absolute left-1/2 top-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-300/40 blur-3xl"
      />
      <motion.div
        style={{
          x: useTransform(x, (v) => v * -1),
          y: useTransform(y, (v) => v * -1),
        }}
        className="absolute left-1/3 top-2/3 h-[50vmax] w-[50vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/30 blur-3xl"
      />
    </div>
  );
}
