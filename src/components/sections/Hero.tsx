"use client";

import { Section } from "../Section";
import { Button } from "../Button";
import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <Section className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-sm font-medium text-accent-500 tracking-wide uppercase mb-6"
        >
          AI/ML Engineer & Full-Stack Developer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl lg:text-7xl font-semibold text-neutral-300 leading-tight mb-8"
        >
          Building intelligent systems that solve real problems
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg lg:text-xl text-neutral-400 leading-relaxed max-w-3xl mb-12"
        >
          I specialize in developing production AI/ML systems, scalable backend
          infrastructure, and full-stack applications. With expertise in RAG
          pipelines, conversational AI, and modern web technologies, I bring
          technical depth and engineering rigor to every project.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button href="#projects" variant="primary">
            View Projects
          </Button>
          <Button href="#contact" variant="secondary">
            Get in Touch
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-400 transition-colors duration-150 group"
            aria-label="Scroll to projects"
          >
            <span>See my work</span>
            <ArrowDown
              className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-200 motion-reduce:transition-none"
              strokeWidth={2}
            />
          </a>
        </motion.div>
      </motion.div>
    </Section>
  );
}
