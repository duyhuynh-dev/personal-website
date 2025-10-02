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
}: ProjectCardProps) {
  return (
    <article className="group relative border-l-4 border-primary-800 dark:border-primary-600 pl-6 transition-all hover:-translate-y-2 duration-300">
      <div className="absolute -left-1 top-0 h-full w-1 bg-primary-700 dark:bg-primary-500" />
      <h3 className="text-[1.725rem] font-bold">
        <a
          className="hover:text-primary-700 dark:hover:text-primary-500 transition-colors inline-block hover:translate-x-1 duration-200"
          href={link}
          target="_blank"
          rel="noreferrer"
        >
          {title}
        </a>
      </h3>
      <p className="mt-2 text-[0.92rem] text-primary-500">{tech}</p>
      <p className="mt-4 text-[1.3125rem]">{description}</p>
    </article>
  );
}
