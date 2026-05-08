"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";


const caseStudies = [
  {
    title: "AI-Powered Knowledge Base",
    category: "AI Product",
    problem: "Customer support agents spent 30% of their time searching for internal documentation.",
    solution: "Built a RAG-based search tool integrating Zendesk and Confluence.",
    impact: "Reduced resolution time by 25% and saved $120k annually.",
    tech: ["OpenAI", "Pinecone", "React", "Python"],
    color: "bg-blue-500/10 border-blue-500/20",
  },
  {
    title: "EdTech Learning Path Optimization",
    category: "Product Growth",
    problem: "High drop-off rate (45%) in the first week of the user journey.",
    solution: "Redesigned onboarding with personalized AI learning paths and gamification.",
    impact: "Increased week 1 retention by 35% and boosted engagement metrics.",
    tech: ["Figma", "Mixpanel", "A/B Testing", "SQL"],
    color: "bg-purple-500/10 border-purple-500/20",
  },
  {
    title: "E-Commerce Checkout Flow",
    category: "Conversion Rate Optimization",
    problem: "Cart abandonment rate was at 70%, above industry average.",
    solution: "Implemented one-click checkout and guest purchase options.",
    impact: "Improved checkout conversion by 18%, generating $2M+ in incremental revenue.",
    tech: ["React", "Stripe", "Google Analytics"],
    color: "bg-green-500/10 border-green-500/20",
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-foreground"
          >
            Featured Case Studies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Deep dives into problems I&apos;ve solved, from user research to technical implementation and business impact.
          </motion.p>
        </div>

        <div className="grid gap-12">
          {caseStudies.map((study, i) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`flex flex-col md:flex-row gap-8 glass rounded-3xl p-6 md:p-8 border ${study.color}`}
            >
              <div className="w-full md:w-1/3 aspect-video bg-muted rounded-2xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-background/50 to-muted/50" />
                <span className="text-muted-foreground font-medium relative z-10">Thumbnail Placeholder</span>
              </div>
              <div className="w-full md:w-2/3 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-background rounded-full text-xs font-medium border border-border shadow-sm">
                    {study.category}
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold mb-4 text-foreground">{study.title}</h3>
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground/80 mb-1 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-destructive"></span>
                      Problem
                    </h4>
                    <p className="text-sm text-muted-foreground">{study.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground/80 mb-1 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      Solution
                    </h4>
                    <p className="text-sm text-muted-foreground">{study.solution}</p>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground/80 mb-2">Impact</h4>
                  <p className="text-sm font-medium text-foreground">{study.impact}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {study.tech.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button className="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity bg-foreground text-background px-4 py-2 rounded-full">
                    Read Full Case Study <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
