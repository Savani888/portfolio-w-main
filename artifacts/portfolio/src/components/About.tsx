import { motion } from 'framer-motion';

const FOCUS_AREAS = [
  "Data Science",
  "Statistical Analysis",
  "Machine Learning",
  "LLM Evaluation",
  "AI Systems"
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-foreground flex items-center gap-4">
              <span className="w-12 h-[1px] bg-primary"></span>
              About me
            </h2>
            
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                I’m a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at
                {" "}<strong className="text-primary font-semibold">Vishwakarma University</strong>, with a current CGPA of 8.2.
              </p>
              <p>
                As a Technical Manager Intern at <span className="text-secondary">Skyflo</span>, I coordinated open-source
                contributor workflows, explored Kubernetes, DevOps, and AI agent ecosystems, and improved project
                documentation while collaborating with the founder on sprint priorities and product roadmap decisions.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel p-8 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 blur-[60px]" />
            <h3 className="font-mono text-sm text-primary mb-6 uppercase tracking-widest">Areas of focus</h3>
            <div className="flex flex-wrap gap-3">
              {FOCUS_AREAS.map((area) => (
                <div
                  key={area}
                  className="px-4 py-2 rounded-lg bg-white/65 border border-primary/15 text-sm font-mono text-foreground"
                >
                  {area}
                </div>
              ))}
            </div>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-mono text-xs text-primary uppercase tracking-widest mb-2">Education</p>
              <h3 className="text-foreground font-semibold">BTech, Computer Science (AI/ML)</h3>
              <p className="text-sm text-muted-foreground mt-1">Vishwakarma University · 2023—2027</p>
              <p className="text-sm text-muted-foreground">CGPA: 8.2</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
