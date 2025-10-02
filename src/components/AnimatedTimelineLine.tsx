import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function AnimatedTimelineLine() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className="absolute left-[0.8125rem] top-0 bottom-0 w-1"
      initial={{ backgroundColor: "#fdc500" }}
      animate={
        isInView
          ? { backgroundColor: "#00509d" }
          : { backgroundColor: "#fdc500" }
      }
      transition={{ duration: 1.5, ease: "easeInOut" }}
    />
  );
}
