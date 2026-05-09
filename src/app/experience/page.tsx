"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";
import Link from "next/link";

const experience = [
  {
    title: "Product Management Intern",
    company: "Tech Solutions Inc.",
    location: "Remote",
    period: "June 2024 - Present",
    description: "Leading the development of an internal AI-driven data visualization tool. Collaborating with engineering teams to define product requirements and roadmaps.",
    highlights: [
      "Reduced report generation time by 40% through automated data pipelines.",
      "Conducted 20+ user interviews to identify pain points in the existing workflow.",
      "Managed a cross-functional team of 4 developers and 1 designer."
    ]
  },
  {
    title: "Full Stack Developer Intern",
    company: "Innovate Labs",
    location: "Bangalore, India",
    period: "Jan 2024 - May 2024",
    description: "Built and maintained web applications using React and Node.js. Focused on improving performance and SEO for client-facing websites.",
    highlights: [
      "Improved page load speeds by 25% through image optimization and lazy loading.",
      "Implemented a real-time notification system using WebSockets.",
      "Contributed to 5+ production-ready feature releases."
    ]
  }
];

const education = [
  {
    degree: "Bachelor of Technology in Computer Science",
    school: "Visvesvaraya Technological University",
    location: "Karnataka, India",
    period: "2021 - 2025",
    description: "Specializing in Artificial Intelligence and Data Science. Maintaining a 3.8/4.0 GPA.",
    highlights: [
      "President of the Coding Club.",
      "Winner of National Level Hackathon 2023.",
      "Relevant Coursework: Machine Learning, Database Systems, Product Management Foundations."
    ]
  },
  {
    degree: "Higher Secondary Education",
    school: "St. Joseph's Pre-University College",
    location: "Bangalore, India",
    period: "2019 - 2021",
    description: "PCMB (Physics, Chemistry, Mathematics, Biology) focus.",
    highlights: ["Ranked in the top 1% of the state board examination."]
  }
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-border/50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <div className="text-sm font-bold tracking-tighter">
            Experience & Education
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">Journey</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A chronological overview of my professional experience and academic background.
          </p>
        </motion.div>

        {/* Experience Section */}
        <section className="mb-24">
          <h2 className="text-2xl font-bold mb-12 flex items-center gap-3">
            <Briefcase className="text-primary" /> Professional Experience
          </h2>
          <div className="space-y-12">
            {experience.map((job, i) => (
              <motion.div
                key={job.title + job.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-8 border-l border-border/50"
              >
                <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-primary" />
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{job.title}</h3>
                    <p className="text-primary font-semibold">{job.company}</p>
                  </div>
                  <div className="text-sm text-muted-foreground flex flex-col items-end">
                    <span className="flex items-center gap-1 font-medium"><Calendar size={14} /> {job.period}</span>
                    <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {job.description}
                </p>
                <ul className="space-y-2">
                  {job.highlights.map((highlight, j) => (
                    <li key={j} className="text-sm flex gap-3 text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0 mt-1.5" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section>
          <h2 className="text-2xl font-bold mb-12 flex items-center gap-3">
            <GraduationCap className="text-primary" /> Education
          </h2>
          <div className="space-y-12">
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-8 border-l border-border/50"
              >
                <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-primary/50" />
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{edu.degree}</h3>
                    <p className="text-primary/80 font-semibold">{edu.school}</p>
                  </div>
                  <div className="text-sm text-muted-foreground flex flex-col items-end">
                    <span className="flex items-center gap-1 font-medium"><Calendar size={14} /> {edu.period}</span>
                    <span className="flex items-center gap-1"><MapPin size={14} /> {edu.location}</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {edu.description}
                </p>
                <ul className="space-y-2">
                  {edu.highlights.map((highlight, j) => (
                    <li key={j} className="text-sm flex gap-3 text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/20 shrink-0 mt-1.5" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Resume Download CTA */}
        <section className="mt-24 text-center">
          <motion.div {...fadeInUp} className="glass p-10 rounded-[2.5rem] border border-border/50">
            <h2 className="text-2xl font-bold mb-4">Need a copy of my resume?</h2>
            <p className="text-muted-foreground mb-8">
              Available in PDF format for offline viewing or printing.
            </p>
            <a 
              href="/resume.pdf" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background rounded-full font-bold hover:scale-105 transition-transform"
              download
            >
              Download Resume PDF
            </a>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
