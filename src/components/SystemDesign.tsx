"use client";

import { motion } from "framer-motion";
import { Database, Server, Cpu, Network, ArrowRight } from "lucide-react";

export default function SystemDesign() {
  return (
    <section id="ai-systems" className="py-24 bg-foreground/5 dark:bg-muted/10">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-foreground"
          >
            AI System Design
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Architectural patterns and system designs for scalable AI products, focusing on RAG pipelines and Recommendation Engines.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* RAG Architecture Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 border border-border/50 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/20 transition-colors" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-extrabold mb-2 text-foreground">RAG Pipeline Architecture</h3>
              <p className="text-muted-foreground mb-8">
                Retrieval-Augmented Generation system for enterprise knowledge bases.
              </p>

              {/* Visual Flow Diagram */}
              <div className="bg-background/80 backdrop-blur rounded-xl p-6 border border-border shadow-sm mb-6">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg border border-border text-sm">
                    <div className="flex items-center gap-2"><Database size={16} /> Data Sources</div>
                    <ArrowRight size={16} className="text-muted-foreground" />
                    <div className="flex items-center gap-2"><Cpu size={16} /> Embeddings Model</div>
                  </div>
                  <div className="flex justify-center text-muted-foreground">
                    <ArrowRight size={16} className="rotate-90" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg border border-border text-sm">
                    <div className="flex items-center gap-2"><Network size={16} /> Vector DB</div>
                    <ArrowRight size={16} className="text-muted-foreground" />
                    <div className="flex items-center gap-2"><Server size={16} /> LLM Generation</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {["LangChain", "Pinecone", "OpenAI", "FastAPI"].map(tech => (
                  <span key={tech} className="text-xs px-2 py-1 bg-muted rounded border border-border">{tech}</span>
                ))}
              </div>
              
              <button className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2">
                View Architecture Details <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>

          {/* Recommendation System Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 border border-border/50 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-purple-500/20 transition-colors" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-extrabold mb-2 text-foreground">Recommendation Engine</h3>
              <p className="text-muted-foreground mb-8">
                Collaborative filtering and content-based recommendation workflow.
              </p>

              {/* Visual Flow Diagram */}
              <div className="bg-background/80 backdrop-blur rounded-xl p-6 border border-border shadow-sm mb-6">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg border border-border text-sm">
                    <div className="flex items-center gap-2"><Database size={16} /> User Events</div>
                    <ArrowRight size={16} className="text-muted-foreground" />
                    <div className="flex items-center gap-2"><Server size={16} /> Feature Store</div>
                  </div>
                  <div className="flex justify-center text-muted-foreground">
                    <ArrowRight size={16} className="rotate-90" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg border border-border text-sm">
                    <div className="flex items-center gap-2"><Cpu size={16} /> Ranking Model</div>
                    <ArrowRight size={16} className="text-muted-foreground" />
                    <div className="flex items-center gap-2"><Network size={16} /> API Gateway</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {["TensorFlow", "Redis", "Kafka", "Python"].map(tech => (
                  <span key={tech} className="text-xs px-2 py-1 bg-muted rounded border border-border">{tech}</span>
                ))}
              </div>

              <button className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2">
                View System Flow <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
