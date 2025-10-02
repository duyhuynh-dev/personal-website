import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function AnimatedWelcome() {
  const text = "Welcome, I'm ";
  const name = "Duy Huynh";
  const [displayedText, setDisplayedText] = useState("");
  const [displayedName, setDisplayedName] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    } else if (currentIndex < text.length + name.length) {
      const timeout = setTimeout(() => {
        setDisplayedName((prev) => prev + name[currentIndex - text.length]);
        setCurrentIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, name]);

  return (
    <div className="relative">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-6xl md:text-7xl lg:text-8xl font-bold text-primary-950 dark:text-primary-100 text-center"
      >
        {displayedText.split("").map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: index * 0.05,
              ease: [0.25, 0.4, 0.25, 1],
            }}
            className="inline-block"
            style={{ whiteSpace: char === " " ? "pre" : "normal" }}
          >
            {char}
          </motion.span>
        ))}
        <span className="inline-block whitespace-nowrap">
          {displayedName.split("").map((char, index) => (
            <motion.span
              key={text.length + index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: (text.length + index) * 0.05,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className="inline-block"
              style={{ whiteSpace: char === " " ? "pre" : "normal" }}
            >
              {char}
            </motion.span>
          ))}
        </span>
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="inline-block ml-1 w-1 h-16 md:h-20 lg:h-24 bg-primary-950 dark:bg-primary-100 align-middle"
          style={{
            opacity: currentIndex >= text.length + name.length ? 0 : 1,
          }}
        />
      </motion.h1>
    </div>
  );
}
