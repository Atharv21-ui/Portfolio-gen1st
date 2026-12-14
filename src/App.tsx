import { useEffect } from 'react';
import { ArrowUpRight, Sparkles, Mail, Code2 } from 'lucide-react';
import Hero from './components/Hero';
import Process from './components/Process';
import Contact from './components/Contact';
import PixelTransition from './components/ui/PixelTransition';
import ScrollStack, { ScrollStackItem } from './components/ui/ScrollStack';
import Lanyard from './components/ui/Lanyard';
import './index.css';

const projects = [
  {
    title: "7ven Heaven",
    category: "Artisan Bakery · 3D & Ordering",
    desc: "Interactive 3D bakery & cafe storefront with live menu, custom cake builder, and real-time order tracking.",
    url: "https://rococo-mousse-659228.netlify.app/",
    color1: "#FF003C",
    color2: "#030305"
  },
  {
    title: "E-Commerce (Fashion Boutique)",
    category: "Fashion · Online Store",
    desc: "A full-featured modern online store experience with curated lookbooks and seamless checkout.",
    url: "https://akuma-gears-demo.netlify.app/",
    color1: "#FF5E00",
    color2: "#030305"
  },
  {
    title: "Dental",
    category: "Healthcare · Clinic Booking",
    desc: "Professional and clean web presence for modern dental care and patient appointments.",
    url: "https://dentaljhs.netlify.app/",
    color1: "#FF003C",
    color2: "#030305"
  },
  {
    title: "Interior Design",
    category: "Architecture · Studio Showcase",
    desc: "Elegant editorial portfolio for modern interior design agencies and spatial concepts.",
    url: "https://interiordesignersjhs.netlify.app/",
    color1: "#FF2A00",
    color2: "#030305"
  },
  {
    title: "Onboard Project",
    category: "SaaS · Client Portal",
    desc: "A streamlined client onboarding platform designed for high-velocity teams.",
    url: "https://lewts.netlify.app/",
    color1: "#FF5E00",
    color2: "#030305"
  },
  {
    title: "Gym",
    category: "Fitness · Membership Hub",
    desc: "High-energy fitness center landing page engineered to convert visitors into members.",
    url: "https://gym-demo-webcreations.netlify.app/",
    color1: "#FF003C",
    color2: "#030305"
  },
  {
    title: "Restaurant",
    category: "Hospitality · Digital Menu",
    desc: "Premium restaurant experience featuring an interactive digital menu and table reservations.",
    url: "https://luxebristo-webcreations.netlify.app/",
    color1: "#FF5E00",
    color2: "#030305"
  },
  {
    title: "Creative Portfolio",
    category: "Agency · Web Creations",
    desc: "Showcase of digital web creations, interactive motion, and design process.",
    url: "https://portfolio-webcreations.netlify.app/#processare",
    color1: "#FF003C",
    color2: "#030305"
  },
  {
    title: "TSS Computer",
    category: "Technology · Enterprise Services",
    desc: "Professional computer hardware, IT solutions, and technology services portal.",
    url: "https://tsscomputer.in/",
    color1: "#FF2A00",
    color2: "#030305"
  },
  {
    title: "E-Commerce Site",
    category: "Retail · Digital Storefront",
    desc: "Modern e-commerce platform and conversion-optimized product storefront.",
    url: "https://ecommercestoredemo-webcreations.netlify.app/",
    color1: "#FF5E00",
    color2: "#030305"
  }
];

function App() {
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href) return;

      e.preventDefault();
      const lenis = (window as any).__lenis;

      if (href === '#') {
        if (lenis) {
          lenis.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const section = document.querySelector(href) as HTMLElement | null;
      if (section) {
        if (lenis) {
          lenis.scrollTo(section);
        } else {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="portfolio-app">
      <Hero />
      <section id="projects" className="portfolio-section" style={{ padding: '0 5vw', display: 'block' }}>
        <div className="projects-header">
          <span className="projects-eyebrow">Selected Works · 10 Live Deployments</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="projects-subtitle">
            Every project below is live and deployed. Launch any site directly or hover/tap a card to preview.
          </p>
        </div>
        <ScrollStack
          useWindowScroll={true}
          itemDistance={50}
          itemScale={0.05}
          itemStackDistance={30}
          stackPosition="25%"
          scaleEndPosition="5%"
          baseScale={0.8}
          scaleDuration={0.5}
          rotationAmount={1.5}
          blurAmount={2}
        >
          {projects.map((project, index) => (
            <ScrollStackItem key={index} itemClassName="project-card">
              <PixelTransition
                firstContent={
                  <div className="project-content">
                    <div className="project-card-top">
                      <span className="project-badge">
                        <span className="project-index">0{index + 1}</span>
                        <span>{project.category}</span>
                      </span>
                      <span className="project-live-pill">
                        <span className="project-live-dot" />
                        Live
                      </span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                    <div className="project-card-actions">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="project-primary-cta"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>Launch Live Site</span>
                        <ArrowUpRight size={16} />
                      </a>
                      <a
                        href="#contact"
                        className="project-secondary-cta"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>Build Similar</span>
                      </a>
                    </div>
                  </div>
                }
                secondContent={
                  <div className="project-content" style={{ backgroundColor: project.color1, color: project.color2 }}>
                    <span className="project-reveal-tag" style={{ borderColor: project.color2, color: project.color2 }}>
                      0{index + 1} · {project.category}
                    </span>
                    <h3 style={{ background: 'none', WebkitTextFillColor: 'initial', color: project.color2 }}>
                      {project.title}
                    </h3>
                    <p style={{ color: project.color2, opacity: 0.85, maxWidth: '520px' }}>
                      {project.desc}
                    </p>
                    <div className="project-card-actions">
                      <a 
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="project-reveal-cta"
                        onClick={(e) => e.stopPropagation()}
                        style={{ 
                          backgroundColor: project.color2,
                          color: project.color1,
                          borderColor: project.color2
                        }}
                      >
                        <span>Open Live Experience</span>
                        <ArrowUpRight size={18} />
                      </a>
                    </div>
                  </div>
                }
                gridSize={12}
                pixelColor={project.color1}
                animationStepDuration={0.4}
                aspectRatio="0"
                style={{ width: '100%', height: '100%' }}
              />
            </ScrollStackItem>
          ))}
        </ScrollStack>

        <div className="projects-bottom-cta">
          <p className="projects-bottom-text">Want a custom website or 3D web experience built for your brand?</p>
          <div className="projects-bottom-buttons">
            <a href="#contact" className="hero-primary-cta">
              <span className="relative z-10 inline-flex items-center gap-2">
                <span>Start Your Project</span>
                <ArrowUpRight size={18} />
              </span>
            </a>
            <a href="#process" className="hero-secondary-cta">
              <span>See How I Work</span>
            </a>
          </div>
        </div>
      </section>
      
      <Process />

      <section id="about" style={{ background: '#050508', minHeight: '100vh', display: 'flex', alignItems: 'stretch', overflow: 'hidden' }}>
        <div className="about-section-container">

          {/* LEFT: Bio */}
          <div className="about-content-left">

            <span style={{ display: 'inline-block', background: 'linear-gradient(135deg,rgba(255,94,0,0.15),rgba(255,0,60,0.15))', border: '1px solid rgba(255,94,0,0.3)', borderRadius: '999px', color: '#ff9c5e', fontSize: '12px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '6px 20px', width: 'fit-content' }}>
              Portfolio · 2026
            </span>

            <h2 style={{ fontSize: '72px', fontWeight: 800, lineHeight: 1.05, color: '#fff', margin: 0, fontFamily: "'Space Grotesk', sans-serif" }}>
              About<br />
              <span className="hero-gradient-text">Me.</span>
            </h2>

            <p style={{ fontSize: '18px', lineHeight: 1.9, color: 'rgba(255,255,255,0.55)', margin: 0, maxWidth: '540px' }}>
              Hey! I'm <strong style={{ color: '#fff', fontWeight: 700 }}>Atharv Singh</strong>, a 16-year-old developer and creative thinker from India. I specialize in crafting beautiful, interactive web experiences that push the boundaries of what browsers can do.
            </p>
            <p style={{ fontSize: '18px', lineHeight: 1.9, color: 'rgba(255,255,255,0.55)', margin: 0, maxWidth: '540px' }}>
              Currently a student at <strong style={{ color: '#fff', fontWeight: 700 }}>RLPS</strong>, I've been programming for 3+ years — building everything from UI design systems to 3D web apps. When I'm not coding, I'm designing, exploring new tech, or working on creative side projects.
            </p>

            {/* Stats */}
            <div className="about-stats-container" style={{ display: 'flex', gap: '40px', marginTop: '8px' }}>
              {[{ num: '3+', label: 'Years Coding' }, { num: '16', label: 'Years Old' }, { num: '10+', label: 'Projects Built' }].map(s => (
                <div key={s.label} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span className="hero-gradient-text" style={{ fontSize: '40px', fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif" }}>{s.num}</span>
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.label}</span>
                </div>
              ))}
            </div>

            {/* Skill chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {['React', 'TypeScript', 'Three.js', 'Node.js', 'Tailwind CSS', 'Figma', 'Next.js'].map(skill => (
                <span key={skill} style={{ padding: '8px 18px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.65)', fontSize: '14px', fontWeight: 500 }}>{skill}</span>
              ))}
            </div>

            {/* Info rows */}
            <div className="about-info-rows" style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '28px' }}>
              {[{ label: 'Location', value: 'India' }, { label: 'School', value: 'RLPS' }, { label: 'Available for', value: 'Freelance · Collabs · Internships' }].map(item => (
                <div key={item.label} style={{ display: 'flex', gap: '20px', alignItems: 'baseline' }}>
                  <span style={{ minWidth: '120px', fontSize: '11px', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600 }}>{item.label}</span>
                  <span style={{ fontSize: '16px', color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>{item.value}</span>
                </div>
              ))}
            </div>

            {/* About Action CTAs */}
            <div className="about-cta-row">
              <a href="#contact" className="hero-primary-cta">
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Sparkles size={16} />
                  <span>Work With Me</span>
                  <ArrowUpRight size={17} />
                </span>
              </a>
              <a href="mailto:atharvjhs2610@gmail.com" className="hero-secondary-cta">
                <Mail size={16} className="text-[#FF5E00]" />
                <span>Email Directly</span>
              </a>
              <a
                href="https://github.com/Atharv21-ui"
                target="_blank"
                rel="noreferrer"
                className="hero-secondary-cta"
              >
                <Code2 size={16} />
                <span>GitHub</span>
              </a>
            </div>

          </div>

          {/* RIGHT: Lanyard — sticky full-height column */}
          <div className="about-lanyard-wrapper">
            <div className="about-lanyard-sticky">
              <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />
            </div>
          </div>

        </div>
      </section>

      <Contact />
    </div>
  );
}

export default App;
