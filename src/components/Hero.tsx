"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-blue-500/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="px-5 py-2 rounded-full border border-primary/20 bg-primary/5 text-base font-bold tracking-tight text-primary mb-8 inline-block shadow-sm">
            👋 Hello, I&apos;m Adhokshaja
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight"
        >
          Turning AI Capabilities <br className="hidden md:block" />
          <span className="text-muted-foreground">into Meaningful Product Experiences</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Bridging the gap between technical complexity and user-centric design.
          Passionate about building AI-driven products that solve real-world problems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="#projects"
            className="flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity w-full sm:w-auto justify-center"
          >
            View Projects <ArrowRight size={18} />
          </Link>
          <Link
            href="/resume.pdf"
            className="flex items-center gap-2 px-8 py-4 bg-muted text-foreground rounded-full font-medium hover:bg-muted/80 transition-colors w-full sm:w-auto justify-center border border-border"
          >
            Download Resume <Download size={18} />
          </Link>
          <Link
            href="#contact"
            className="flex items-center gap-2 px-8 py-4 glass text-foreground rounded-full font-medium hover:bg-muted/50 transition-colors w-full sm:w-auto justify-center"
          >
            Contact Me <Mail size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
