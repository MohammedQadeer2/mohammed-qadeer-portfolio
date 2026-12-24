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

        <div className="space-y-6 text-base lg:text-lg text-neutral-400 leading-relaxed">
          <p>
            I&apos;m a Computer Science student at ISL Engineering College with
            a strong focus on AI/ML engineering and backend development. My
            work centers on building production-ready intelligent systems,
            particularly conversational AI, RAG pipelines, and scalable web
            applications.
          </p>

          <p>
            Through hands-on projects, I&apos;ve developed expertise in
            LangChain, FastAPI, modern frontend frameworks, and cloud
            deployment. I completed a web development internship at Labmentix
            Pvt Ltd, where I contributed to building real-world applications
            and collaborating with development teams.
          </p>

          <p>
            I&apos;m passionate about bridging cutting-edge AI research with
            practical, maintainable software. Whether working on agentic AI
            systems, backend infrastructure, or full-stack applications, I
            prioritize clean architecture, thoughtful design, and engineering
            excellence.
          </p>

          <p>
            I&apos;m actively seeking opportunities in AI/ML engineering, LLM
            application development, and backend-focused full-stack roles where
            I can contribute to innovative projects and continue growing as a
            software engineer.
          </p>
        </div>
      </motion.div>
    </Section>
  );
}
