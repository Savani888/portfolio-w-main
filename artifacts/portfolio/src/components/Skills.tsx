import { motion } from 'framer-motion';
import { Database, Layout, Terminal, BrainCircuit, Cpu } from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    title: "Data Science & Analytics",
    icon: <BrainCircuit className="text-primary w-6 h-6" />,
    skills: ["Pandas", "NumPy", "Data Analysis", "EDA", "Data Cleaning", "Statistical Analysis", "Data Visualization", "KPI Tracking", "Machine Learning"]
  },
  {
    title: "AI & Machine Learning",
    icon: <Layout className="text-secondary w-6 h-6" />,
    skills: ["PyTorch", "Transformers", "LangChain", "LangGraph", "Tool Calling", "Context Engineering", "Memory Management", "MLflow"]
  },
  {
    title: "Programming",
    icon: <Terminal className="text-accent w-6 h-6" />,
    skills: ["Python", "SQL", "JavaScript", "TypeScript", "C", "Java", "Data Structures & Algorithms"]
  },
  {
    title: "Databases & Vector Stores",
    icon: <Database className="text-primary w-6 h-6" />,
    skills: ["PostgreSQL", "MongoDB", "Redis", "Neo4j", "FAISS", "Pinecone"]
  },
  {
    title: "BI, Tools & Infrastructure",
    icon: <Cpu className="text-secondary w-6 h-6" />,
    skills: ["Power BI", "Excel", "Git", "Linux", "Docker", "Kubernetes"]
  },
  {
    title: "Web & Backend",
    icon: <Layout className="text-secondary w-6 h-6" />,
    skills: ["React", "Next.js", "Node.js", "FastAPI", "Flask", "Express"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-white/35 border-y border-primary/10">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-foreground flex items-center gap-4 mb-4">
            <span className="w-12 h-[1px] bg-primary"></span>
            Skills & tools
          </h2>
          <p className="text-muted-foreground font-mono">Technologies and methods from my work and studies.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-6 rounded-2xl hover:bg-white/5 transition-colors border border-white/5"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-foreground">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-mono text-muted-foreground bg-primary/5 rounded border border-primary/10 hover:text-primary hover:border-primary/25 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
