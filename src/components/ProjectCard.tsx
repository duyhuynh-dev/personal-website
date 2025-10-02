import { motion } from "framer-motion";

interface ProjectCardProps {
  title: string;
  tech: string;
  description: string;
  link: string;
  delay?: number;
}

export default function ProjectCard({
  title,
  tech,
  description,
  link,
  delay = 0,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.4, 0.25, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative border-l-4 border-primary-800 pl-6 transition-all"
    >
      <motion.div
        className="absolute -left-1 top-0 h-full w-1 bg-primary-700 origin-top"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: delay + 0.2 }}
      />
      <h3 className="text-[1.725rem] font-bold">
        <motion.a
          className="hover:text-primary-700 transition-colors"
          href={link}
          target="_blank"
          rel="noreferrer"
          whileHover={{ x: 4 }}
          transition={{ duration: 0.2 }}
        >
          {title}
        </motion.a>
      </h3>
      <p className="mt-2 text-[0.92rem] text-primary-500">{tech}</p>
      <p className="mt-4 text-[1.3125rem]">{description}</p>
    </motion.article>
  );
}
