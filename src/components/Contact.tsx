"use client";

import { motion } from "framer-motion";
import { Mail, FileText } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold tracking-tight mb-4"
        >
          Let&apos;s Connect
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground mb-12 max-w-2xl mx-auto"
        >
          I&apos;m currently open for new opportunities in Product Management and AI Strategy. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6"
        >
          <a
            href="mailto:adhokshajasn04@gmail.com"
            className="flex items-center gap-3 px-6 py-4 glass rounded-full hover:bg-foreground hover:text-background transition-all group"
          >
            <Mail size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-medium">Email Me</span>
          </a>
          <a
            href="https://www.linkedin.com/in/adhokshaja-srinivas"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-4 glass rounded-full hover:bg-foreground hover:text-background transition-all group"
          >
            <FaLinkedin size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-medium">LinkedIn</span>
          </a>
          <a
            href="https://github.com/Adhok01"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-4 glass rounded-full hover:bg-foreground hover:text-background transition-all group"
          >
            <FaGithub size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-medium">GitHub</span>
          </a>
          <a
            href="https://wa.me/91XXXXXXXXXX" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-4 glass rounded-full hover:bg-foreground hover:text-background transition-all group"
          >
            <FaWhatsapp size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-medium">WhatsApp</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <div className="glass max-w-md mx-auto p-8 rounded-3xl border border-border text-left">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <FileText className="text-primary" /> Grab My Resume
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Get a detailed overview of my experience, education, and technical skills.
            </p>
            <a
              href="/resume.pdf"
              className="block text-center w-full py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              Download PDF
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
