"use client";

import { motion } from "framer-motion";
import { 
  ExternalLink, 
  ArrowLeft, 
  Layers, 
  Cpu, 
  Code2, 
  Globe, 
  AlertCircle, 
  CheckCircle2, 
  Lightbulb, 
  Rocket,
  ChevronRight,
  Workflow
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";
import { ProjectDetail } from "@/data/projects";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

interface ProjectDetailViewProps {
  project: ProjectDetail;
}

export default function ProjectDetailView({ project }: ProjectDetailViewProps) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-border/50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/#projects" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <ArrowLeft size={16} /> Back to Projects
          </Link>
          <div className="text-sm font-bold tracking-tighter">
            {project.title}
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <section className="container mx-auto px-6 mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-6 inline-block border border-primary/20">
                {project.category}
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                {project.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                {project.tagline}
              </p>
              
              <div className="flex flex-wrap gap-4 mb-10">
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-full font-bold hover:opacity-90 transition-all"
                >
                  <FaGithub size={20} /> GitHub Repo
                </a>
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 glass rounded-full font-bold hover:bg-muted transition-all border border-border"
                >
                  <ExternalLink size={20} /> Live Demo
                </a>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.techStack.flatMap(stack => stack.items).map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-muted/50 rounded-md text-xs font-medium border border-border/50">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-video rounded-3xl overflow-hidden glass border border-border/50 group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-50 group-hover:opacity-70 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground font-medium">
                <p>Project Banner Image</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="container mx-auto px-6 mb-24">
          <div className="max-w-4xl mx-auto">
            <motion.div {...fadeInUp} className="glass p-8 md:p-12 rounded-[2rem] border border-border/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32" />
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Layers className="text-primary" /> Overview
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Problem & Solution */}
        <section className="container mx-auto px-6 mb-24 grid md:grid-cols-2 gap-8">
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl border border-border/50"
          >
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-destructive">
              <AlertCircle size={20} /> Problem Statement
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {project.problemStatement}
            </p>
          </motion.div>
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass p-8 rounded-3xl border border-border/50"
          >
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-green-500">
              <CheckCircle2 size={20} /> The AI Solution
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {project.solution}
            </p>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-6 mb-24">
          <h2 className="text-3xl font-bold mb-12 text-center">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {project.features.map((feature, i) => (
              <motion.div
                key={feature.title}
                whileInView={{ opacity: 1, scale: 1 }}
                initial={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-2xl border border-border/50 hover:border-primary/50 transition-colors group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                  <Rocket size={24} />
                </div>
                <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Tech Stack Grid */}
        <section className="container mx-auto px-6 mb-24 bg-muted/30 py-20 rounded-[3rem]">
          <h2 className="text-3xl font-bold mb-12 text-center">Technology Stack</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {project.techStack.map((stack, i) => (
              <motion.div
                key={stack.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                  {i === 0 && <Code2 size={16} />}
                  {i === 1 && <Layers size={16} />}
                  {i === 2 && <Cpu size={16} />}
                  {i === 3 && <Globe size={16} />}
                  {stack.category}
                </h4>
                <ul className="space-y-2">
                  {stack.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-foreground font-medium">
                      <ChevronRight size={14} className="text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Workflow / Architecture */}
        <section className="container mx-auto px-6 mb-24">
          <div className="max-w-4xl mx-auto glass p-8 md:p-12 rounded-[2rem] border border-border/50">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Workflow className="text-primary" /> System Workflow
            </h2>
            <div className="bg-background/50 rounded-2xl p-8 border border-border/30 mb-8 font-mono text-sm overflow-x-auto text-center">
              <p className="whitespace-nowrap text-primary py-4">
                {project.architecture.description}
              </p>
            </div>
            <p className="text-muted-foreground">
              The system architecture is designed for high scalability and low latency, ensuring the AI responses are both accurate and fast.
            </p>
          </div>
        </section>

        {/* Screenshots / Gallery */}
        <section className="container mx-auto px-6 mb-24">
          <h2 className="text-3xl font-bold mb-12 text-center">Screenshots & Demo</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {project.screenshots.map((screen, i) => (
              <motion.div
                key={i}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                className="group relative aspect-video rounded-2xl overflow-hidden glass border border-border/50"
              >
                <div className="absolute inset-0 bg-muted flex items-center justify-center text-muted-foreground italic">
                   {screen.caption}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <p className="font-bold text-foreground">{screen.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Challenges, Learnings, Future */}
        <section className="container mx-auto px-6 mb-24">
          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl border border-border/50"
            >
              <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
                <AlertCircle size={20} className="text-orange-500" /> Challenges
              </h4>
              <ul className="space-y-4">
                {project.challenges.map((c, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0 mt-1.5" />
                    {c}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass p-8 rounded-3xl border border-border/50"
            >
              <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Lightbulb size={20} className="text-yellow-500" /> Key Learnings
              </h4>
              <ul className="space-y-4">
                {project.learnings.map((l, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0 mt-1.5" />
                    {l}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass p-8 rounded-3xl border border-border/50"
            >
              <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Rocket size={20} className="text-blue-500" /> Future Roadmap
              </h4>
              <ul className="space-y-4">
                {project.futureImprovements.map((f, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-1.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="container mx-auto px-6 text-center">
          <div className="glass p-12 rounded-[3rem] border border-border/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full scale-150 -z-10" />
            <h2 className="text-3xl font-bold mb-6">Interested in this project?</h2>
            <p className="text-muted-foreground mb-10 max-w-2xl mx-auto">
              Feel free to check out the repository, try the live demo, or reach out to discuss how this solution can be applied to your specific needs.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href={project.githubUrl} className="flex items-center gap-2 font-bold hover:text-primary transition-colors">
                <FaGithub size={20} /> View Source
              </a>
              <a href={project.liveUrl} className="flex items-center gap-2 font-bold hover:text-primary transition-colors">
                <ExternalLink size={20} /> Explore Live
              </a>
              <Link href="/#contact" className="flex items-center gap-2 font-bold hover:text-primary transition-colors">
                <Globe size={20} /> Get in Touch
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
