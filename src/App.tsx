import React from 'react';
import { motion } from 'motion/react';
import { 
  Video, 
  Image as ImageIcon, 
  MonitorPlay, 
  Palette, 
  Wand2, 
  Layers, 
  Mail, 
  Phone, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { Chatbot } from './components/Chatbot';
import { ImageAnalyzer } from './components/ImageAnalyzer';

const skills = [
  { name: 'Adobe Premiere Pro', icon: Video },
  { name: 'Adobe After Effects', icon: MonitorPlay },
  { name: 'Adobe Photoshop', icon: ImageIcon },
  { name: 'Color Grading', icon: Palette },
  { name: 'Photo Retouching', icon: Wand2 },
  { name: 'Motion Graphics', icon: Layers },
];

const projects = [
  {
    id: 1,
    title: 'Cinematic Travel Vlog',
    category: 'Video Editing & Color Grading',
    image: 'https://picsum.photos/seed/travel/800/600',
  },
  {
    id: 2,
    title: 'Brand Identity Reveal',
    category: 'Motion Graphics',
    image: 'https://picsum.photos/seed/brand/800/600',
  },
  {
    id: 3,
    title: 'Fashion Editorial',
    category: 'Photo Retouching',
    image: 'https://picsum.photos/seed/fashion/800/600',
  },
  {
    id: 4,
    title: 'Music Video Promo',
    category: 'VFX & Editing',
    image: 'https://picsum.photos/seed/music/800/600',
  },
];

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-green selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/50 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="font-display font-bold text-xl tracking-tight">TR.</a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#ai-critique" className="hover:text-white transition-colors">AI Critique</a>
            <a href="#contact" className="text-brand-green hover:text-green-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-green/20 rounded-full blur-[120px] opacity-50 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
              Available for freelance work
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] tracking-tight mb-8">
              Crafting visual <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-300">
                stories that matter.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl leading-relaxed">
              Hi, I'm Tarequr Rahman. A professional Video Editor & Graphic Designer specializing in motion, color, and visual impact.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a 
                href="#projects"
                className="px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors flex items-center gap-2"
              >
                View My Work <ArrowRight size={18} />
              </a>
              <a 
                href="#contact"
                className="px-8 py-4 bg-white/5 border border-white/10 text-white font-medium rounded-full hover:bg-white/10 transition-colors"
              >
                Get in touch
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="aspect-square rounded-3xl overflow-hidden bg-[#111] border border-white/5 relative"
            >
              <img 
                src="https://picsum.photos/seed/portrait/800/800" 
                alt="Tarequr Rahman" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">About Me</h2>
              <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
                <p>
                  With years of experience in the creative industry, I transform raw footage and blank canvases into compelling visual narratives. My approach combines technical precision with artistic intuition.
                </p>
                <p>
                  Whether it's a high-energy promotional video, a delicate photo retouch, or complex motion graphics, I bring a meticulous eye for detail to every project. I believe that great design and editing should be invisible—allowing the story to take center stage.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">My Arsenal</h2>
            <p className="text-gray-400 text-lg max-w-2xl">The tools and techniques I use to bring ideas to life.</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-3xl bg-[#111] border border-white/5 hover:border-brand-green/30 hover:bg-white/[0.02] transition-all group"
              >
                <skill.icon size={32} className="text-gray-500 group-hover:text-brand-green mb-6 transition-colors" />
                <h3 className="text-xl font-medium">{skill.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-16"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Selected Work</h2>
              <p className="text-gray-400 text-lg max-w-2xl">A showcase of my recent editing and design projects.</p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6 bg-[#111]">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                  <div className="absolute top-6 right-6 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ExternalLink size={20} />
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-brand-green text-sm font-medium">{project.category}</span>
                </div>
                <h3 className="text-2xl font-display font-bold group-hover:text-brand-green transition-colors">{project.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Critique Section */}
      <ImageAnalyzer />

      {/* Contact Section */}
      <section id="contact" className="py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">Let's work together.</h2>
            <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto">
              Have a project in mind? I'm currently available for freelance opportunities. Let's create something amazing.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <a 
                href="mailto:tareqsbmc1@gmail.com"
                className="flex items-center gap-4 px-8 py-6 rounded-2xl bg-[#111] border border-white/5 hover:border-brand-green/50 transition-colors w-full md:w-auto"
              >
                <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                  <Mail size={24} />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-500 mb-1">Email me at</p>
                  <p className="font-medium text-lg">tareqsbmc1@gmail.com</p>
                </div>
              </a>
              
              <a 
                href="tel:+1234567890" // Placeholder phone
                className="flex items-center gap-4 px-8 py-6 rounded-2xl bg-[#111] border border-white/5 hover:border-brand-green/50 transition-colors w-full md:w-auto"
              >
                <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                  <Phone size={24} />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-500 mb-1">Call me at</p>
                  <p className="font-medium text-lg">Available on request</p>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Tarequr Rahman. All rights reserved.</p>
      </footer>

      {/* Floating AI Chatbot */}
      <Chatbot />
    </div>
  );
}

