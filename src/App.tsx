import React, { useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  Code2, 
  Layout, 
  Database, 
  Smartphone, 
  Trophy,
  Briefcase,
  GraduationCap,
  Download,
  Terminal,
  Cpu,
  Globe,
  Layers
} from 'lucide-react';
import { portfolioData } from './data';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface Project {
  name: string;
  description: string;
  tech: string[];
  role: string;
  url?: string;
}

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Interactive Background Components ---

const FloatingSyntax = () => {
  const snippets = [
    '<div>', 'const', 'map()', 'export', 'interface', 'async', 'await', 
    '{}', '[]', '=>', 'import', 'return', '<App />', 'useEffect', 'Promise'
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-20">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: Math.random() * window.innerHeight 
          }}
          animate={{
            x: [null, Math.random() * window.innerWidth],
            y: [null, Math.random() * window.innerHeight],
          }}
          transition={{
            duration: Math.random() * 20 + 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute text-blue-500/30 font-mono text-xs whitespace-nowrap"
          style={{ fontSize: Math.random() * 10 + 10 }}
        >
          {snippets[i % snippets.length]}
        </motion.div>
      ))}
    </div>
  );
};

const CursorGlow = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-10 pointer-events-none"
      style={{
        background: useTransform(
          [mouseX, mouseY],
          ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(59, 130, 246, 0.06), transparent 80%)`
        )
      }}
    />
  );
};

// --- UI Components ---

const SectionTitle = ({ children, icon: Icon }: { children: React.ReactNode; icon: any }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="flex items-center gap-4 mb-12"
  >
    <div className="relative group">
      <div className="absolute -inset-2 bg-blue-500/20 rounded-xl blur-lg group-hover:bg-blue-500/40 transition-all" />
      <div className="relative p-3 rounded-xl bg-slate-800 border border-slate-700 text-blue-400">
        <Icon size={28} />
      </div>
    </div>
    <h2 className="text-4xl font-bold text-slate-100 tracking-tight">{children}</h2>
  </motion.div>
);

const Card = ({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -8, scale: 1.02 }}
    className={cn(
      "group relative bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 overflow-hidden",
      className
    )}
  >
    {/* Hover Glow Effect */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="relative z-10">{children}</div>
  </motion.div>
);

const App = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 selection:bg-blue-500/30 overflow-x-hidden">
      <FloatingSyntax />
      <CursorGlow />
      
      {/* Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-blue-500 origin-left z-[100]" style={{ scaleX }} />

      <nav className="fixed top-0 w-full z-50 bg-[#020617]/80 backdrop-blur-xl border-b border-slate-800/50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
              SO
            </div>
            <span className="text-xl font-bold tracking-tighter text-slate-100 hidden sm:block">
              SAMUEL.DEV
            </span>
          </motion.div>
          <div className="flex gap-8 text-sm font-semibold tracking-wide">
            {['Experience', 'Skills', 'Projects'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="hover:text-blue-400 transition-colors relative group py-2"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-40 pb-20 relative z-20">
        {/* Hero Section */}
        <section className="mb-48">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-8"
            >
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold mb-6"
              >
                <Terminal size={14} />
                AVAILABLE FOR NEW OPPORTUNITIES
              </motion.div>
              <h1 className="text-7xl md:text-8xl font-black text-slate-50 mb-8 tracking-tighter leading-[0.9]">
                Building <span className="text-blue-500">Scalable</span> <br />
                Digital Experiences.
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed">
                {portfolioData.about}
              </p>
              <div className="flex flex-wrap gap-6">
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={`mailto:${portfolioData.email}`}
                  className="px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-blue-500/20 flex items-center gap-3"
                >
                  <Mail size={20} />
                  Start a Project
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={portfolioData.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-5 border border-slate-700 hover:border-slate-500 rounded-2xl font-bold transition-all flex items-center gap-3 bg-slate-900/50 cursor-pointer"
                >
                  <Download size={20} />
                  View Resume
                </motion.a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="lg:col-span-4 hidden lg:block"
            >
              <div className="relative">
                <div className="absolute -inset-10 bg-blue-500/20 rounded-full blur-[100px] animate-pulse" />
                <div className="relative grid grid-cols-2 gap-4">
                  {[Code2, Layers, Cpu, Globe].map((Icon, i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, delay: i * 0.5, repeat: Infinity }}
                      className="aspect-square bg-slate-800/80 backdrop-blur-xl border border-slate-700 rounded-3xl flex items-center justify-center text-blue-400 shadow-2xl"
                    >
                      <Icon size={48} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="mb-48 scroll-mt-32">
          <SectionTitle icon={Briefcase}>Professional Path</SectionTitle>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-blue-500/20 to-transparent hidden md:block" />
            <div className="space-y-12 md:pl-12">
              {portfolioData.experience.map((exp, idx) => (
                <Card key={idx} delay={idx * 0.1}>
                  <div className="flex flex-wrap justify-between items-start mb-6 gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{exp.role}</h3>
                      <p className="text-blue-500 font-bold text-lg">{exp.company}</p>
                    </div>
                    <span className="px-4 py-1.5 rounded-xl bg-blue-500/10 text-blue-400 text-sm font-bold border border-blue-500/20">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-4">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex gap-4 text-slate-400 leading-relaxed text-lg">
                        <ChevronRight className="shrink-0 text-blue-500 mt-1" size={20} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Grid */}
        <section id="skills" className="mb-48 scroll-mt-32">
          <SectionTitle icon={Cpu}>Technical Arsenal</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkillCategory title="Frontend" icon={Layout} skills={portfolioData.skills.frontend} color="text-cyan-400" border="hover:border-cyan-500/50" />
            <SkillCategory title="Backend" icon={Database} skills={portfolioData.skills.backend} color="text-emerald-400" border="hover:border-emerald-500/50" />
            <SkillCategory title="Mobile" icon={Smartphone} skills={portfolioData.skills.mobile} color="text-purple-400" border="hover:border-purple-500/50" />
            <SkillCategory title="DevOps" icon={Trophy} skills={portfolioData.skills.devops} color="text-orange-400" border="hover:border-orange-500/50" />
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mb-48 scroll-mt-32">
          <SectionTitle icon={Layers}>Selected Works</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {(portfolioData.projects as Project[]).map((project, idx) => (
              <Card key={idx} delay={idx * 0.1} className="h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors leading-tight">
                    {project.name}
                  </h3>
                  {project.url ? (
                    <a 
                      href={project.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all cursor-pointer"
                    >
                      <ExternalLink size={20} />
                    </a>
                  ) : (
                    <div className="p-2 rounded-lg bg-slate-800 text-slate-400 group-hover:text-blue-400 group-hover:bg-blue-500/10 transition-all">
                      <ExternalLink size={20} />
                    </div>
                  )}
                </div>
                <p className="text-slate-400 mb-8 text-lg leading-relaxed flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t: string, i: number) => (
                    <span key={i} className="px-3 py-1 text-xs font-black uppercase tracking-widest rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Education & Honors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <section>
            <SectionTitle icon={GraduationCap}>Education</SectionTitle>
            <Card>
              <h3 className="text-2xl font-bold text-slate-100 mb-2">{portfolioData.education.degree}</h3>
              <p className="text-blue-500 font-bold text-lg mb-4">{portfolioData.education.school}</p>
              <div className="flex flex-col gap-1 text-slate-400">
                <p className="flex items-center gap-2 font-medium"><Briefcase size={16}/> {portfolioData.education.period}</p>
                <p className="flex items-center gap-2 font-medium"><Globe size={16}/> {portfolioData.education.location}</p>
              </div>
            </Card>
          </section>
          <section>
            <SectionTitle icon={Trophy}>Milestones</SectionTitle>
            {portfolioData.honors.map((honor, i) => (
              <Card key={i}>
                <h3 className="text-2xl font-bold text-slate-100 mb-2">{honor.title}</h3>
                <p className="text-blue-500 font-bold mb-4">{honor.awarder} • {honor.date}</p>
                <p className="text-slate-400 text-lg leading-relaxed">{honor.description}</p>
              </Card>
            ))}
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-64 pt-20 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center font-bold text-white text-xs">SO</div>
              <span className="text-lg font-bold text-slate-100 tracking-tight">SAMUEL.DEV</span>
            </div>
            <p className="text-slate-500 font-medium italic">"Building the future, one line of code at a time."</p>
          </div>
          
          <div className="flex flex-col items-end gap-6">
            <div className="flex gap-4">
              <motion.a 
                whileHover={{ y: -5, color: '#3b82f6' }}
                href={portfolioData.github} 
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 transition-all shadow-xl hover:shadow-blue-500/10"
              >
                <Github size={24} />
              </motion.a>
              <motion.a 
                whileHover={{ y: -5, color: '#3b82f6' }}
                href={portfolioData.linkedin} 
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 transition-all shadow-xl hover:shadow-blue-500/10"
              >
                <Linkedin size={24} />
              </motion.a>
              <motion.a 
                whileHover={{ y: -5, color: '#3b82f6' }}
                href={`mailto:${portfolioData.email}`} 
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 transition-all shadow-xl hover:shadow-blue-500/10"
              >
                <Mail size={24} />
              </motion.a>
            </div>
            <p className="text-slate-500 text-sm font-bold tracking-widest uppercase">© 2026 Samuel Okhawe</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

const SkillCategory = ({ title, icon: Icon, skills, color, border }: { title: string; icon: any; skills: string[]; color: string; border: string }) => (
  <Card className={cn("flex flex-col gap-6", border)}>
    <div className={cn("p-4 w-fit rounded-2xl bg-slate-800 border border-slate-700", color)}>
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-black uppercase tracking-wider text-slate-100">{title}</h3>
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, i) => (
        <span key={i} className="px-3 py-1.5 text-sm font-bold text-slate-400 bg-slate-800/50 rounded-lg border border-slate-700/50 group-hover:text-slate-200 transition-colors">
          {skill}
        </span>
      ))}
    </div>
  </Card>
);

export default App;
