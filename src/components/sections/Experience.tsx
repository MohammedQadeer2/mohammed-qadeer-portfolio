"use client";

import { Section } from "../Section";
import { experience, education } from "@/data/professional";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap } from "lucide-react";

function ExperienceItem({
  item,
  index,
}: {
  item: (typeof experience)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 pb-12 border-l-2 border-neutral-700 last:pb-0"
    >
      <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-accent-600 border-2 border-neutral-950" />

      <div className="mb-4">
        <h3 className="text-xl font-semibold text-neutral-300 mb-1">
          {item.role}
        </h3>
        <p className="text-base font-medium text-accent-500 mb-2">
          {item.company}
          {item.location && (
            <span className="text-neutral-500"> • {item.location}</span>
          )}
        </p>
        <p className="text-sm text-neutral-500">{item.period}</p>
      </div>

      <ul className="space-y-2 mb-4">
        {item.description.map((desc, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-neutral-400">
            <span className="text-accent-600 mt-1.5 flex-shrink-0">•</span>
            <span>{desc}</span>
          </li>
        ))}
      </ul>

      {item.technologies && item.technologies.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded text-xs font-medium bg-neutral-800 text-neutral-400 border border-neutral-700"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {item.certificatePath && (
        <div className="mt-4">
          <a
            href={item.certificatePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-400 hover:text-accent-500 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z" />
            </svg>
            <span>View Internship Certificate</span>
          </a>
        </div>
      )}
    </motion.div>
  );
}

function EducationItem({
  item,
  index,
}: {
  item: (typeof education)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 pb-12 border-l-2 border-neutral-700 last:pb-0"
    >
      <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-accent-600 border-2 border-neutral-950" />

      <div className="mb-2">
        <h3 className="text-xl font-semibold text-neutral-300 mb-1">
          {item.degree}
        </h3>
        <p className="text-base font-medium text-accent-500 mb-2">
          {item.institution}
          {item.location && (
            <span className="text-neutral-500"> • {item.location}</span>
          )}
        </p>
        <p className="text-sm text-neutral-500 mb-2">{item.period}</p>
        {item.focus && (
          <p className="text-sm text-neutral-400">Focus: {item.focus}</p>
        )}
      </div>
    </motion.div>
  );
}

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <Section id="experience" className="bg-neutral-950">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-16">
          <h2 className="text-4xl lg:text-5xl font-semibold text-neutral-300 mb-4">
            Experience & Education
          </h2>
          <p className="text-lg text-neutral-400 max-w-3xl">
            Professional background and academic foundation in software
            engineering and computer science.
          </p>
        </div>

        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-6 h-6 text-accent-500" strokeWidth={2} />
              <h3 className="text-2xl font-semibold text-neutral-300">
                Work Experience
              </h3>
            </div>
            <div className="space-y-0">
              {experience.map((item, index) => (
                <ExperienceItem key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap
                className="w-6 h-6 text-accent-500"
                strokeWidth={2}
              />
              <h3 className="text-2xl font-semibold text-neutral-300">
                Education
              </h3>
            </div>
            <div className="space-y-0">
              {education.map((item, index) => (
                <EducationItem key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
