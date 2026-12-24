"use client";

import { Section } from "../Section";
import { projects } from "@/data/projects";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group rounded-lg border border-neutral-700 bg-neutral-900 p-8 hover:border-neutral-600 transition-colors duration-200 motion-reduce:transition-none"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-2xl font-semibold text-neutral-300">
              {project.title}
            </h3>
            {project.status === "ongoing" && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-accent-900/50 text-accent-400 border border-accent-800">
                Ongoing
              </span>
            )}
          </div>
          <p className="text-sm font-medium text-accent-500">
            {project.tagline}
          </p>
        </div>
      </div>

      <p className="text-neutral-400 leading-relaxed mb-6">
        {project.description}
      </p>

      <div className="mb-6">
        <h4 className="text-sm font-semibold text-neutral-300 mb-3">
          Key Highlights
        </h4>
        <ul className="space-y-2">
          {project.highlights.map((highlight, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-neutral-400">
              <span className="text-accent-600 mt-1.5 flex-shrink-0">•</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-semibold text-neutral-300 mb-3">
          Technologies
        </h4>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-md text-xs font-medium bg-neutral-800 text-neutral-300 border border-neutral-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {project.links && (
        <div className="flex items-center gap-4 pt-4 border-t border-neutral-700">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-accent-500 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
            >
              <ExternalLink className="w-4 h-4" strokeWidth={2} />
              <span>Live Demo</span>
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-accent-500 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              <span>Source Code</span>
            </a>
          )}
        </div>
      )}

      <div className="mt-4 text-xs text-neutral-500">{project.year}</div>
    </motion.article>
  );
}

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <Section id="projects" className="bg-neutral-950">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-16">
          <h2 className="text-4xl lg:text-5xl font-semibold text-neutral-300 mb-4">
            Selected Projects
          </h2>
          <p className="text-lg text-neutral-400 max-w-3xl">
            A curated collection of AI/ML systems, full-stack applications, and
            backend infrastructure projects demonstrating technical depth and
            engineering excellence.
          </p>
        </div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
