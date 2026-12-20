import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projectsList = [
  {
    id: 1,
    title: "DRAGEN_AI_DOCUMENT_PLATFORM",
    subtitle: "AI-powered document intelligence and collaboration platform. Combines document management with Retrieval-Augmented Generation (RAG) to enable context-aware document question answering. Built with a React frontend and Python-based backend services, with a focus on seamless document interaction and intelligent information retrieval.",
    tags: ["React", "Django", "Python", "PostgreSQL", "REST APIs", "RAG", "AI"],
    link: "https://dragen-wheat.vercel.app",
    glow: "shadow-[0_0_40px_rgba(239,68,68,0.25)]"
  },
  {
    id: 2,
    title: "NOVEL_LAUNCH_PAD",
    subtitle: "Personal author portfolio and literary showcase. Features an immersive reading-focused interface designed to present published creative work through responsive layouts, visual storytelling, and carefully crafted user experiences. Deployed as a live web application.",
    tags: ["React", "Tailwind CSS", "GSAP", "UI/UX"],
    link: "https://authorjamesnobel.vercel.app",
    glow: "shadow-[0_0_40px_rgba(239,68,68,0.25)]"
  },
  {
    id: 3,
    title: "BASKMART_ECOMMERCE",
    subtitle: "E-commerce web application focused on product discovery and shopping workflows. Designed to provide an intuitive browsing experience through reusable interface components, organized product presentation, and responsive frontend architecture.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "MERN Stack"],
    glow: "shadow-[0_0_40px_rgba(220,38,38,0.25)]"
  },
  {
    id: 4,
    title: "SAEC_AI_CONSULTANT",
    subtitle: "Predictive campus intelligence terminal and assistant network. Powered by LLM orchestration via the Gemini intelligence core. Integrated asynchronous communication over a Flask REST API gateway. Delivers rapid institutional diagnostics and data routing.",
    tags: ["Python", "Flask", "Gemini API", "React", "Tailwind CSS"],
    glow: "shadow-[0_0_40px_rgba(220,38,38,0.25)]"
  },
  {
    id: 5,
    title: "INSTAMETRIC_DASHBOARD",
    subtitle: "Social media analytics dashboard concept focused on presenting Instagram creator performance and engagement metrics. Designed around clear data visualization, intuitive UI layers, and responsive analytics rendering.",
    tags: ["React", "JavaScript", "Tailwind CSS", "Data Analytics"],
    glow: "shadow-[0_0_40px_rgba(185,28,28,0.25)]"
  },
  {
    id: 6,
    title: "PHMLY",
    subtitle: "Competitive productivity and collaborative learning platform helping friends stay accountable, share progress, and achieve goals together. Features Conversation Rooms, voice-enabled Buddies, Project Vault with multi-select downloads, daily Goal Tracker rankings, and Room Invitations.",
    tags: ["React.js", "TypeScript", "Vite", "Supabase", "Vercel"],
    link: "https://phmly.vercel.app",
    glow: "shadow-[0_0_40px_rgba(239,68,68,0.25)]"
  },
];

export default function Projects() {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray(".project-slide", triggerRef.current);

      const getLayoutConfig = () => {
        const isMobile = window.innerWidth < 768;
        return {
          isMobile,
          initialXMultiplier: isMobile ? 45 : 400,
          initialZOffset: isMobile ? -110 : -250,
          activeCardX: isMobile ? 0 : -170,
          activeCardRotY: isMobile ? 6 : 25,
          idleCardRotY: isMobile ? -8 : -25,
          nextCardRotY: isMobile ? -6 : -15,
          exitXMultiplier: isMobile ? 90 : 300,
          exitScale: isMobile ? 1.25 : 1.6,
          nextCardXMultiplier: isMobile ? 0 : 120
        };
      };

      let config = getLayoutConfig();

      const initCards = () => {
        cards.forEach((card, index) => {
          const isEven = index % 2 === 0;
          const direction = isEven ? -1 : 1;

          if (index > 0) {
            gsap.set(card, {
              z: index * config.initialZOffset,
              x: direction * config.initialXMultiplier,
              rotationY: direction * config.idleCardRotY,
              scale: 1 - index * 0.05,
              opacity: Math.max(0.15, 1 - index * 0.22),
              pointerEvents: "none"
            });
          } else {
            gsap.set(card, {
              rotationY: config.activeCardRotY,
              x: config.activeCardX,
              z: 0,
              scale: 1,
              opacity: 1,
              pointerEvents: "auto"
            });
          }
        });
      };

      initCards();

      const t1 = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: `+=${cards.length * (config.isMobile ? 95 : 120)}%`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      cards.forEach((card, index) => {
        const isEven = index % 2 === 0;
        const currentDirection = isEven ? -1 : 1;

        if (index < cards.length - 1) {
          const nextCard = cards[index + 1];
          const nextDirection = (index + 1) % 2 === 0 ? -1 : 1;

          t1.to(card, {
            z: 500,
            x: currentDirection * config.exitXMultiplier,
            scale: config.exitScale,
            opacity: 0,
            pointerEvents: "none",
            ease: "power2.inOut"
          }, index)
            .to(nextCard, {
              z: 0,
              x: nextDirection * config.nextCardXMultiplier,
              rotationY: nextDirection * config.nextCardRotY,
              scale: 1,
              opacity: 1,
              pointerEvents: "auto",
              ease: "power2.inOut"
            }, index);
        }
      });

      const handleResize = () => {
        config = getLayoutConfig();
        initCards();
        ScrollTrigger.refresh();
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="projects" ref={triggerRef} className="relative w-full min-h-screen motion-safe:h-[100dvh] md:motion-safe:h-screen bg-[#050505] overflow-hidden select-none py-16 motion-safe:py-0">
      <div className='relative w-full motion-safe:h-full'>

        {/* Title Section Header */}
        <div className="w-full relative z-30 mb-10 motion-safe:mb-0">
          <h2 className='motion-safe:absolute motion-safe:top-8 motion-safe:sm:top-14 motion-safe:left-1/2 motion-safe:-translate-x-1/2 text-center text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-white whitespace-nowrap'>
            Featured <span className='text-neon-red'>Projects</span>
            <div className="w-28 sm:w-40 h-[3px] bg-neon-red rounded-full neon-glow mx-auto mt-2" />
          </h2>
        </div>

        {/* 3D Transform Render Area */}
        <div
          ref={containerRef}
          className="relative flex flex-col motion-safe:flex-row items-center justify-center gap-5 motion-safe:gap-0 w-full motion-safe:h-full px-4 motion-safe:px-0 pt-14 sm:pt-16 md:pt-0"
          style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
        >
          {projectsList.map((project, idx) => (
            <div
              key={project.id}
              className={`project-slide relative motion-safe:absolute w-[92%] sm:w-[85%] max-w-[640px] min-h-[360px] max-h-[72dvh] sm:h-[380px] rounded-2xl border border-red-950/60 hover:border-neon-red/50 bg-gradient-to-br from-black via-[#0d0202] to-[#1a0505] p-5 sm:p-8 flex flex-col justify-between transition-[border-color,box-shadow] duration-300 ${project.glow}`}
            >
              {/* Card Meta details */}
              <div className="overflow-hidden">
                <div className='flex justify-between items-center font-mono text-[10px] tracking-widest text-red-500 mb-3 sm:mb-5'>
                  <span className='opacity-60'>SYSTEM_INDEX // 0{idx + 1}</span>
                </div>

                <h3 className='text-lg sm:text-2xl md:text-3xl font-black tracking-wide font-sans text-white uppercase break-words'>
                  {project.title}
                </h3>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 py-1 text-xs font-mono text-neon-red hover:text-hover-red transition-colors duration-200 group/link focus:outline-none focus-visible:underline"
                  >
                    <span>Visit Live Project</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </a>
                )}

                <p className='text-[11.5px] sm:text-xs font-mono text-neutral-400 mt-2.5 sm:mt-4 tracking-normal sm:tracking-wide leading-relaxed overflow-y-auto max-h-[155px] sm:max-h-[145px] pr-1'>
                  {project.subtitle}
                </p>
              </div>

              {/* Tech Stack Footer */}
              <div className="border-t border-red-950/80 pt-3.5 sm:pt-5 mt-3">
                <div className='flex flex-wrap gap-1.5 sm:gap-2'>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] sm:text-[12px] px-2 py-0.5 sm:py-1 bg-red-950/20 border border-red-900/30 rounded text-neutral-400 hover:text-red-400 hover:border-red-500/40 transition-colors duration-200 whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}