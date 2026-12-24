"use client";

import { Section } from "../Section";
import { skills } from "@/data/professional";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

function SkillCategory({
  skill,
  index,
}: {
  skill: (typeof skills)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <h3 className="text-lg font-semibold text-neutral-300 mb-4">
        {skill.category}
      </h3>
      <div className="flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <span
            key={item}
            className="px-4 py-2 rounded-md text-sm font-medium bg-neutral-800 text-neutral-300 border border-neutral-700 hover:border-neutral-600 hover:bg-neutral-750 transition-colors duration-150"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <Section id="skills" className="bg-neutral-900">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-16">
          <h2 className="text-4xl lg:text-5xl font-semibold text-neutral-300 mb-4">
            Technical Skills
          </h2>
          <p className="text-lg text-neutral-400 max-w-3xl">
            Core competencies spanning AI/ML engineering, full-stack
            development, cloud infrastructure, and modern software engineering
            practices.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          {skills.map((skill, index) => (
            <SkillCategory key={skill.category} skill={skill} index={index} />
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
