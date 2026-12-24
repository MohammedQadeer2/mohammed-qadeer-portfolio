"use client";

import { Section } from "../Section";
import { certificates } from "@/data/certificates";
import { ExternalLink, Award } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

function CertificateCard({
  certificate,
  index,
}: {
  certificate: (typeof certificates)[0];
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
      {/* Certificate Preview Area */}
      <div className="relative aspect-[4/3] bg-gradient-to-br from-neutral-800 to-neutral-900 border-b border-neutral-700 flex items-center justify-center">
        <div className="text-center p-8">
          <Award className="w-16 h-16 text-accent-600 mx-auto mb-4" strokeWidth={1.5} />
          <p className="text-sm text-neutral-500">Certificate Preview</p>
        </div>
        {/* When actual thumbnail images are available, replace with: */}
        <Image
          src={certificate.thumbnailPath || certificate.certificatePath}
          alt={certificate.title}
          fill
          className="object-cover"
        />
       
      </div>

      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-neutral-300 mb-2 leading-snug">
            {certificate.title}
          </h3>
          <p className="text-sm font-medium text-accent-500 mb-1">
            {certificate.organization}
          </p>
          <div className="flex items-center gap-2 text-sm text-neutral-500">
            <span>{certificate.type}</span>
            {certificate.date && (
              <>
                <span>•</span>
                <span>{certificate.date}</span>
              </>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-neutral-700">
          <a
            href={certificate.certificatePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-300 hover:text-accent-500 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
          >
            <ExternalLink className="w-4 h-4" strokeWidth={2} />
            <span>View Certificate</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <Section id="certifications" className="bg-neutral-900">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-16">
          <h2 className="text-4xl lg:text-5xl font-semibold text-neutral-300 mb-4">
            Certifications
          </h2>
          <p className="text-lg text-neutral-400 max-w-3xl">
            Professional certifications and course completions demonstrating
            continuous learning in web development and data science.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {certificates.map((certificate, index) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              index={index}
            />
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
