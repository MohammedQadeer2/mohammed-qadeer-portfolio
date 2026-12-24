"use client";

import { Section } from "../Section";
import { Button } from "../Button";
import { Download } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <Section className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-2 lg:order-1"
        >
          <div className="relative aspect-square max-w-md mx-auto lg:max-w-none">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-900/20 to-accent-950/20 rounded-2xl" />
            <div className="relative w-full h-full rounded-2xl border-2 border-neutral-700 bg-neutral-900 flex items-center justify-center overflow-hidden">
              {/* Initials-based fallback - replace with actual image */}
              <div className="text-8xl lg:text-9xl font-bold text-neutral-700">
                MQ
              </div>
              {/* Uncomment and use when actual profile image is available:
              <Image
                src="/profile.jpg"
                alt="Mohammed Qadeer"
                fill
                className="object-cover"
                priority
              />
              */}
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="order-1 lg:order-2"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-sm font-medium text-accent-500 tracking-wide uppercase mb-4"
          >
            Software Engineer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-4xl lg:text-6xl font-semibold text-neutral-300 leading-tight mb-6"
          >
            Mohammed Qadeer
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="space-y-2 mb-8"
          >
            <p className="text-lg lg:text-xl text-neutral-400 leading-relaxed">
              <span className="text-accent-500 font-medium">AI/ML Engineer</span>
            </p>
            <p className="text-lg lg:text-xl text-neutral-400 leading-relaxed">
              <span className="text-accent-500 font-medium">Agentic AI & LLM Applications</span>
            </p>
            <p className="text-lg lg:text-xl text-neutral-400 leading-relaxed">
              <span className="text-accent-500 font-medium">Backend-Focused Full-Stack Developer</span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-base lg:text-lg text-neutral-400 leading-relaxed mb-8"
          >
            Building production AI/ML systems with expertise in RAG pipelines,
            conversational AI, and scalable backend infrastructure. Currently
            pursuing B.E. in Computer Science with hands-on experience in
            modern web technologies and AI-driven applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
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
