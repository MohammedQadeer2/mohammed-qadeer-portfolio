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
      className="group rounded-lg border border-neutral-700 bg-neutral-900 overflow-hidden hover:border-neutral-600 transition-colors duration-200 motion-reduce:transition-none"
    >
      {/* Project Image Placeholder */}
      <div className="relative aspect-video bg-gradient-to-br from-neutral-800 to-neutral-900 border-b border-neutral-700">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-bold text-neutral-700 mb-2">
              {project.title.substring(0, 2).toUpperCase()}
            </div>
            <div className="text-xs text-neutral-600">
              Project Screenshot Placeholder
            </div>
          </div>
        </div>
        {/* Replace with actual image:
        <Image
          src={`/projects/${project.id}.jpg`}
          alt={project.title}
          fill
          className="object-cover"
        />
        */}
        {project.status === "ongoing" && (
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-accent-900/90 text-accent-400 border border-accent-800 backdrop-blur-sm">
              Ongoing
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-2xl font-semibold text-neutral-300 mb-2">
            {project.title}
          </h3>
          <p className="text-sm font-medium text-accent-500 mb-3">
            {project.tagline}
          </p>
          <p className="text-neutral-400 leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded text-xs font-medium bg-neutral-800 text-neutral-400 border border-neutral-700"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 6 && (
              <span className="px-2.5 py-1 rounded text-xs font-medium text-neutral-500">
                +{project.technologies.length - 6} more
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-neutral-700">
          {project.links?.live && (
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
          {project.links?.github && (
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
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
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
            AI/ML systems, full-stack applications, and intelligent solutions
            built with modern technologies and engineering best practices.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
