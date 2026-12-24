"use client";

import { Section } from "../Section";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <Section id="about" className="bg-neutral-900">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-4xl lg:text-5xl font-semibold text-neutral-300 mb-8">
          About Me
        </h2>

        <div className="prose prose-lg prose-invert max-w-none">
          <p className="text-lg text-neutral-400 leading-relaxed mb-6">
            I&apos;m an AI/ML Engineer and Full-Stack Developer focused on building
            intelligent systems that deliver real value. My work centers on
            production AI systems, particularly Retrieval-Augmented Generation
            (RAG) pipelines, conversational AI, and scalable backend
            infrastructure.
          </p>

          <p className="text-lg text-neutral-400 leading-relaxed mb-6">
            With a strong foundation in both machine learning and software
            engineering, I bridge the gap between cutting-edge AI research and
            practical, maintainable production systems. I specialize in
            designing and implementing end-to-end solutions—from data pipelines
            and model integration to RESTful APIs and responsive user
            interfaces.
          </p>

          <p className="text-lg text-neutral-400 leading-relaxed mb-6">
            I value clean architecture, thoughtful API design, and code that is
            both performant and maintainable. Whether working with Python and
            FastAPI on the backend, or TypeScript and React on the frontend, I
            prioritize engineering excellence and attention to detail.
          </p>

          <p className="text-lg text-neutral-400 leading-relaxed">
            When I&apos;m not coding, I&apos;m exploring the latest developments in AI/ML,
            contributing to open source, and continuously refining my craft as a
            software engineer.
          </p>
        </div>
      </motion.div>
    </Section>
  );
}
