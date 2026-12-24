"use client";

import { Section } from "../Section";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Server, Workflow } from "lucide-react";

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

        <div className="space-y-5 text-base text-neutral-400 leading-relaxed mb-10">
          <p className="leading-loose">
            I&apos;m a Computer Science student at ISL Engineering College
            specializing in AI/ML engineering and backend development. My work
            centers on building production-ready intelligent systems,
            particularly conversational AI, RAG pipelines, and scalable web
            applications using modern frameworks and cloud technologies.
          </p>

          <p className="leading-loose">
            Through hands-on projects and a web development internship at
            Labmentix Pvt Ltd, I&apos;ve developed expertise in LangChain,
            FastAPI, Next.js, and deployment workflows. I&apos;m actively
            seeking opportunities in AI/ML engineering and LLM application
            development where I can contribute to innovative projects and
            continue growing as a software engineer.
          </p>
        </div>

        {/* Focus Areas */}
        <div>
          <h3 className="text-lg font-semibold text-neutral-300 mb-6">
            What I Focus On
          </h3>
          <div className="grid gap-6 sm:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-start gap-3"
            >
              <div className="p-2.5 rounded-lg bg-accent-900/20 border border-accent-800/50 flex-shrink-0">
                <Brain className="w-5 h-5 text-accent-500" strokeWidth={2} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-neutral-300 mb-1">
                  AI Engineering
                </h4>
                <p className="text-sm text-neutral-500">
                  LLMs, RAG systems and intelligent agents
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-start gap-3"
            >
              <div className="p-2.5 rounded-lg bg-accent-900/20 border border-accent-800/50 flex-shrink-0">
                <Server className="w-5 h-5 text-accent-500" strokeWidth={2} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-neutral-300 mb-1">
                  Backend Systems
                </h4>
                <p className="text-sm text-neutral-500">
                  APIs, databases and infrastructure
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-start gap-3"
            >
              <div className="p-2.5 rounded-lg bg-accent-900/20 border border-accent-800/50 flex-shrink-0">
                <Workflow className="w-5 h-5 text-accent-500" strokeWidth={2} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-neutral-300 mb-1">
                  AI Workflows
                </h4>
                <p className="text-sm text-neutral-500">
                  Tool calling and automation
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
