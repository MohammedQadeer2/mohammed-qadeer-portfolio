"use client";

import { Section } from "../Section";
import { Button } from "../Button";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail } from "lucide-react";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          website: "", // Honeypot field
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");

        // Handle validation errors
        if (data.errors && Array.isArray(data.errors)) {
          const errors: Record<string, string> = {};
          data.errors.forEach((err: { field: string; message: string }) => {
            errors[err.field] = err.message;
          });
          setFieldErrors(errors);
          setErrorMessage("Please correct the errors below.");
        } else {
          // Handle general errors (rate limit, duplicate, server error)
          setErrorMessage(data.message || "An error occurred. Please try again.");
        }
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <Section id="contact" className="bg-neutral-950">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="mb-16 text-center">
          <h2 className="text-4xl lg:text-5xl font-semibold text-neutral-300 mb-4">
            Get in Touch
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            Interested in working together or have a question? Feel free to
            reach out through the form below or connect with me directly.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-neutral-300 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={status === "submitting"}
                  className={`w-full px-4 py-3 rounded-md bg-neutral-900 border text-neutral-300 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-accent-600 focus:border-transparent transition-colors duration-150 ${
                    fieldErrors.name
                      ? "border-red-500"
                      : "border-neutral-700"
                  } ${status === "submitting" ? "opacity-50 cursor-not-allowed" : ""}`}
                  placeholder="Your name"
                />
                {fieldErrors.name && (
                  <p className="mt-1 text-sm text-red-400">{fieldErrors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-neutral-300 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={status === "submitting"}
                  className={`w-full px-4 py-3 rounded-md bg-neutral-900 border text-neutral-300 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-accent-600 focus:border-transparent transition-colors duration-150 ${
                    fieldErrors.email
                      ? "border-red-500"
                      : "border-neutral-700"
                  } ${status === "submitting" ? "opacity-50 cursor-not-allowed" : ""}`}
                  placeholder="your.email@example.com"
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-sm text-red-400">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-neutral-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  disabled={status === "submitting"}
                  className={`w-full px-4 py-3 rounded-md bg-neutral-900 border text-neutral-300 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-accent-600 focus:border-transparent transition-colors duration-150 resize-none ${
                    fieldErrors.message
                      ? "border-red-500"
                      : "border-neutral-700"
                  } ${status === "submitting" ? "opacity-50 cursor-not-allowed" : ""}`}
                  placeholder="Your message..."
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-sm text-red-400">{fieldErrors.message}</p>
                )}
              </div>

              <div>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={status === "submitting"}
                  className="w-full sm:w-auto"
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </Button>

                {status === "success" && (
                  <p className="mt-4 text-sm text-accent-500">
                    Message sent successfully! I&apos;ll get back to you soon.
                  </p>
                )}

                {status === "error" && errorMessage && (
                  <p className="mt-4 text-sm text-red-400">{errorMessage}</p>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-neutral-300 mb-4">
                  Direct Contact
                </h3>
                <div className="space-y-4">
                  <a
                    href="mailto:mr0060195@gmail.com"
                    className="flex items-center gap-3 text-neutral-400 hover:text-accent-500 transition-colors duration-150 group"
                  >
                    <Mail
                      className="w-5 h-5 flex-shrink-0"
                      strokeWidth={2}
                    />
                    <span className="text-sm">contact@mohammedqadeer.com</span>
                  </a>

                  <a
                    href="https://linkedin.com/in/mohammed-qadeer-80a877253"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-neutral-400 hover:text-accent-500 transition-colors duration-150 group"
                  >
                    <svg
                      className="w-5 h-5 flex-shrink-0"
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
                    <span className="text-sm">LinkedIn Profile</span>
                  </a>

                  <a
                    href="https://github.com/mohammedqadeer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-neutral-400 hover:text-accent-500 transition-colors duration-150 group"
                  >
                    <svg
                      className="w-5 h-5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                    <span className="text-sm">GitHub Profile</span>
                  </a>
                </div>
              </div>

              <div className="pt-8 border-t border-neutral-700">
                <p className="text-sm text-neutral-500 leading-relaxed">
                  I&apos;m currently open to new opportunities and interesting
                  projects. Whether you&apos;re looking for an AI/ML engineer, a
                  backend specialist, or a full-stack developer, let&apos;s
                  discuss how we can work together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
