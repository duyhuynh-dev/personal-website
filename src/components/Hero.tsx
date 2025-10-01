import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-bold tracking-tight"
      >
        Hello, I’m Duy.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="mt-4 max-w-prose text-lg"
      >
        Building interactive, motion-rich web experiences. Explore my About,
        Projects, and Skills.
      </motion.p>
      <div className="mt-10 flex gap-4 text-primary-900">
        {[
          { href: "/about", label: "About" },
          { href: "/projects", label: "Projects" },
          { href: "/skills", label: "Skills" },
        ].map((l) => (
          <motion.a
            key={l.href}
            href={l.href}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="underline hover:text-primary-700"
          >
            {l.label}
          </motion.a>
        ))}
      </div>
    </section>
  );
}
