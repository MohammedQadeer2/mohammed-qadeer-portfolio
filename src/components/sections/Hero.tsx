"use client";

import { Section } from "../Section";
import { Button } from "../Button";
import { Download } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
export function Hero() {
  return (
    <Section className="pt-12 pb-12 sm:pt-16 sm:pb-14 lg:pt-24 lg:pb-20">
      <div className="flex flex-col lg:grid lg:grid-cols-[400px_1fr] gap-6 sm:gap-8 lg:gap-12 xl:gap-16 items-center max-w-6xl mx-auto">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-1 lg:order-1 w-full max-w-[280px] sm:max-w-xs lg:max-w-none mx-auto lg:mx-0"
        >
          <div className="relative w-full aspect-square">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-900/20 to-accent-950/20 rounded-2xl" />
            <div className="relative w-full h-full rounded-2xl border-2 border-neutral-700 bg-neutral-900 flex items-center justify-center overflow-hidden">
              {/* Initials-based fallback - replace with actual image */}
              <div className="text-6xl sm:text-7xl lg:text-8xl font-bold text-neutral-700">
                MQ
              </div>
              Uncomment and use when actual profile image is available:
              <Image
                src="/profile.jpg"
                alt="Mohammed Qadeer"
                fill
                className="object-cover"
                priority
              />
             
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="order-2 lg:order-2 w-full text-center lg:text-left"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-sm font-medium text-accent-500 tracking-wide uppercase mb-3"
          >
            Software Engineer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold text-neutral-300 leading-tight mb-4"
          >
            Mohammed Qadeer
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="space-y-1.5 mb-5"
          >
            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
              <span className="text-accent-500 font-medium">AI/ML Engineer</span>
            </p>
            <p className="text-sm sm:text-base text-neutral-500 leading-relaxed lg:pl-4">
              Specializing in Agentic AI & LLM Applications
            </p>
            <p className="text-sm sm:text-base text-neutral-500 leading-relaxed">
              Backend-Focused Full-Stack Developer
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-6 max-w-xl mx-auto lg:mx-0"
          >
            Building production AI/ML systems with expertise in RAG pipelines,
            conversational AI, and scalable backend infrastructure. Pursuing B.E.
            in Computer Science with hands-on experience in AI-driven applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center lg:justify-start"
          >
            <Button href="#contact" variant="primary">
              Get in Touch
            </Button>
            <Button
              href="https://github.com/MohammedQadeer2"
              variant="secondary"
              external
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
              GitHub
            </Button>
            <Button
              href="https://www.linkedin.com/in/mohammed-qadeer-486385373"
              variant="secondary"
              external
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </Button>
            <Button href="/resume.pdf" variant="secondary" external>
              <Download className="w-4 h-4" strokeWidth={2} />
              Resume
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}
