import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useVelocity, useTransform } from "framer-motion";

export default function CasinoCursor() {
  const x = useMotionValue(-80);
  const y = useMotionValue(-80);
  const sx = useSpring(x, { stiffness: 420, damping: 32, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 420, damping: 32, mass: 0.35 });
  const vx = useSpring(useVelocity(sx), { stiffness: 180, damping: 24 });
  const tilt = useTransform(vx, [-1800, 1800], [-18, 18]);
  const [ready, setReady] = useState(false);
  const [hot, setHot] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return undefined;
    setReady(true);
    document.documentElement.classList.add("house-cursor");
    const move = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target;
      const clickable = target?.closest?.("button, a, input, select, textarea, label, [role='button']");
      setHot(Boolean(clickable));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("house-cursor");
    };
  }, [x, y]);

  if (!ready) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[90]"
      style={{ x: sx, y: sy }}
    >
      <motion.div style={{ rotate: tilt }} className={`chip-cursor ${hot ? "is-hot" : ""}`}>
        <span>$</span>
      </motion.div>
    </motion.div>
  );
}
