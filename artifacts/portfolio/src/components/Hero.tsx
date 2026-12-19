import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="hero-section relative min-h-screen overflow-hidden">
      <div className="hero-blush hero-blush-one" />
      <div className="hero-blush hero-blush-two" />

      <div className="relative z-10 container mx-auto px-6 max-w-6xl">
        <nav className="hero-nav flex items-center justify-between mt-6 px-5 py-3 rounded-full">
          <a href="#top" className="font-serif text-xl font-bold text-foreground tracking-tight">
            Savani<span className="text-primary">.</span>
          </a>
          <div className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm text-muted-foreground">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#projects" className="hover:text-primary transition-colors">Work</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </nav>

        <div className="grid md:grid-cols-[1.05fr_.95fr] items-center gap-8 md:gap-4 py-12 md:py-14">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10"
          >
            <p className="hero-eyebrow inline-flex items-center gap-2 rounded-full px-4 py-2 mb-7">
              <Sparkles size={14} />
              GENERATIVE AI · DATA · CURIOSITY
            </p>

            <h1 className="hero-title text-foreground mb-6">
              Hello, I’m<br />
              <span>Savani Bhimellu.</span>
            </h1>

            <p className="text-xl md:text-2xl text-foreground/80 font-light leading-snug max-w-xl">
              I make technology feel a little more <em className="text-primary font-serif">human.</em>
            </p>
            <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
              AI/ML undergraduate exploring creative, useful, and trustworthy Generative AI —
              from RAG experiences to evaluating how people build trust in LLMs.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#projects" className="hero-button-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-full">
                Explore my work <ArrowDown size={16} />
              </a>
              <a
                href={`${import.meta.env.BASE_URL}Savani_RESUME_DS_updated.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-button-secondary inline-flex items-center gap-2 px-6 py-3.5 rounded-full"
              >
                View resume <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
              <span className="availability-dot" />
              Open to Generative AI opportunities
              <span className="hidden sm:inline text-primary/50">✳</span>
              Vishwakarma University · BTech AI/ML
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="hero-visual relative flex items-center justify-center"
            aria-label="Generative AI creative process illustration"
          >
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="hero-orb">
              <div className="hero-orb-core">
                <Sparkles size={38} strokeWidth={1.4} />
              </div>
            </div>
            <div className="hero-floating-card hero-floating-card-top">
              <span className="hero-card-icon"><Sparkles size={15} /></span>
              A spark of an idea
            </div>
            <div className="hero-floating-card hero-floating-card-bottom">
              <span className="hero-card-dot" />
              Prompt <span className="text-primary">→</span> possibility
            </div>
            <div className="hero-side-note">A little imagination<br />goes a long way.</div>
          </motion.div>
        </div>

        <div className="hero-bottom-line flex items-center justify-between border-t py-4 text-xs font-mono text-muted-foreground">
          <span>PUNE, INDIA · 2023—2027</span>
          <a href="#about" className="inline-flex items-center gap-2 hover:text-primary transition-colors">
            A little more about me <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
