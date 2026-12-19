import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: "TravelEval: Auditing Reliability, Bias and Trust in Tourism LLMs",
    category: "LLM Evaluation",
    description: "An evidence-backed evaluation framework measuring hallucinations, geographic bias, and real-time accuracy across 200–300+ tourism queries, plus a trust study with 80–150 participants using t-tests and ANOVA.",
    tech: ["NLP", "Statistics", "t-tests", "ANOVA"],
    github: "https://github.com/Savani888/GenAI-Travel-Evaluation"
  },
  {
    id: 2,
    title: "AI Voice Agent for Insurance Collections",
    category: "Voice AI",
    description: "A voice bot and mobile collections app with real-time intent detection and interruption handling; reduced manual follow-ups by 40%+, improved engagement by 30%, and collection efficiency by 25%.",
    tech: ["Twilio", "Dialogflow", "Google Cloud STT/TTS"],
    github: "https://github.com/Savani888/bc-app"
  },
  {
    id: 3,
    title: "RAG-Based Document Question Answering System",
    category: "Generative AI",
    description: "A document ingestion and semantic question-answering workflow using Gemini, LangChain, and FAISS, achieving 85%+ answer relevance on domain-specific queries.",
    tech: ["LangChain", "FAISS", "Gemini", "Python", "Streamlit"],
    github: "https://github.com/Savani888/RAG-Based-Document-Q-A-System"
  },
  {
    id: 4,
    title: "Arduino-Based Obstacle-Avoiding Robot",
    category: "Embedded Systems",
    description: "An obstacle-avoiding robot with crash detection and GPS functionality; awarded first prize at the 2023 Capstone Project Showcase.",
    tech: ["Arduino", "GPS", "Embedded Systems"],
    github: "https://github.com/Savani888"
  }
];

const FILTERS = ["All", "Generative AI", "Voice AI", "LLM Evaluation", "Embedded Systems"];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = PROJECTS.filter(p => 
    activeFilter === "All" || p.category.includes(activeFilter)
  );

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <h2 className="text-3xl font-bold text-foreground flex items-center gap-4 mb-4">
              <span className="w-12 h-[1px] bg-secondary"></span>
              Selected projects
            </h2>
            <p className="text-muted-foreground font-mono">Applied AI, data science, and engineering work.</p>
          </div>

          <div className="flex flex-wrap gap-2 p-1 glass-panel rounded-2xl w-fit">
            {FILTERS.map(filter => (
              <button
                key={filter}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-colors ${
                  activeFilter === filter
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="group glass-panel rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-medium">
                    {project.category}
                  </span>
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  >
                    <Github size={16} />
                  </a>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map(tech => (
                    <span key={tech} className="text-xs font-mono text-secondary px-2 py-1 rounded border border-secondary/20 bg-secondary/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
