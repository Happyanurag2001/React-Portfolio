import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef, useState, useEffect, useCallback } from "react";

const Agence = () => {
  gsap.registerPlugin(ScrollTrigger);

  const heroRef = useRef(null);
  const aboutImageRef = useRef(null);
  const statsRef = useRef(null);
  const timelineRef = useRef(null);
  const valuesRef = useRef(null);
  
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState("journey");

  // Enhanced dark theme colors matching HomeHeroText
  const colors = {
    primary: 'rgb(59, 130, 246)', // blue-500
    secondary: 'rgb(239, 68, 68)', // red-500
    accent: 'rgb(168, 85, 247)', // purple-500
    dark: {
      bg: 'rgb(17, 24, 39)', // gray-900
      card: 'rgb(31, 41, 55)', // gray-800
      border: 'rgb(55, 65, 81)' // gray-700
    },
    light: {
      text: 'rgb(243, 244, 246)', // gray-100
      muted: 'rgba(243, 244, 246, 0.6)'
    }
  };

  const stats = [
    { number: "50+", label: "Projects", suffix: "+" },
    { number: "5", label: "Years", suffix: "+" },
    { number: "30", label: "Clients", suffix: "+" },
    { number: "100", label: "Dedication", suffix: "%" }
  ];

  const timeline = [
    {
      year: "2024-Present",
      title: "Master of Computer Applications",
      company: "KIET Group of Institutions, Ghaziabad",
      description: "Pursuing advanced studies with focus on frontend development and modern web technologies",
      icon: "🚀"
    },
    {
      year: "2020-2023",
      title: "Bachelor's in Science (Computer Application)",
      company: "DAV (PG) College, Kanpur",
      description: "Built strong foundation in computer science principles and software development",
      icon: "💻"
    },
    {
      year: "2019-2020",
      title: "Intermediate (PCM)",
      company: "Oxford Model Senior Secondary School, Kanpur",
      description: "Laid the groundwork for technical education with focus on science and mathematics",
      icon: "🔬"
    }
  ];

  const values = [
    {
      icon: "🎯",
      title: "User-Centric Design",
      description: "Every pixel serves a purpose. Creating interfaces that users love to interact with."
    },
    {
      icon: "⚡",
      title: "Performance First",
      description: "Speed matters. Optimizing every aspect to deliver lightning-fast experiences."
    },
    {
      icon: "🔧",
      title: "Clean Code",
      description: "Maintainability is key. Writing elegant, scalable, and understandable code."
    },
    {
      icon: "🚀",
      title: "Innovation",
      description: "Thinking outside the box. Approaching challenges with creativity and modern solutions."
    }
  ];

  const techStack = {
    frontend: ["React", "Tailwind CSS", "JavaScript", "HTML/CSS", "Bootstrap"],
    tools: ["Git", "Figma", "VS Code", "GSAP", "Framer Motion"],
    learning: ["Next.js", "TypeScript", "Three.js"]
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useGSAP(() => {
    // Hero section animation
    gsap.from(heroRef.current?.children, {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out"
    });

    // About image parallax
    gsap.to(aboutImageRef.current, {
      scrollTrigger: {
        trigger: aboutImageRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      },
      y: -80
    });

    // Stats counter animation
    if (statsRef.current) {
      statsRef.current.querySelectorAll(".stat-number").forEach((el) => {
        const target = parseFloat(el.dataset.target);
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 80%"
          },
          innerText: 0,
          duration: 2,
          ease: "power2.out",
          onUpdate: function() {
            const current = Math.ceil(this.targets()[0].innerText);
            const suffix = el.dataset.suffix;
            el.innerText = current + (suffix || "");
          }
        });
      });
    }

    // Timeline animation
    if (timelineRef.current) {
      gsap.from(timelineRef.current.children, {
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 70%"
        },
        x: -100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
      });
    }

    // Values cards animation
    if (valuesRef.current) {
      gsap.from(valuesRef.current.children, {
        scrollTrigger: {
          trigger: valuesRef.current,
          start: "top 70%"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      });
    }
  });

  const SectionTitle = ({ children, subtitle }) => (
    <div className="text-center mb-16 relative">
      <div className="inline-block relative">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight mb-4 relative z-10">
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            {children}
          </span>
        </h2>
        <div 
          className="absolute -top-6 -right-6 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle at center, rgba(59, 130, 246, 0.15) 0%, transparent 70%)`
          }}
        ></div>
      </div>
      {subtitle && (
        <p className="text-xl md:text-2xl text-gray-400 mt-4 max-w-2xl mx-auto font-light">
          {subtitle}
        </p>
      )}
    </div>
  );

  const GlowCard = ({ children, className = "", hover = true }) => (
    <div 
      className={`
        relative backdrop-blur-xl bg-gradient-to-br from-gray-900/50 to-gray-900/30 
        border border-gray-800 rounded-2xl p-8 transition-all duration-300
        hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/10
        ${hover ? 'hover:scale-[1.02]' : ''}
        ${className}
      `}
      style={{
        background: `
          linear-gradient(135deg, 
            rgba(17, 24, 39, 0.7) 0%,
            rgba(31, 41, 55, 0.5) 50%,
            rgba(17, 24, 39, 0.7) 100%
          )
        `,
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
      }}
    >
      <div 
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.1) 0%, transparent 70%)`
        }}
      ></div>
      {children}
    </div>
  );

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 overflow-hidden">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px),
              linear-gradient(180deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        ></div>
        
        {/* Dynamic Spotlight */}
        <div 
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${50 + mousePos.x * 0.05}% ${50 + mousePos.y * 0.05}%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`,
            transition: 'background 0.5s ease-out'
          }}
        ></div>
      </div>

      {/* HERO SECTION */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-20">
        <div ref={heroRef} className="text-center max-w-6xl relative">
          {/* Badge */}
          <div className="inline-block mb-12">
            <div className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 backdrop-blur-xl">
              <span className="text-blue-300 font-semibold tracking-widest text-sm uppercase">
                🚀 Open to Work Opportunities
              </span>
            </div>
          </div>
          
          {/* Main Title */}
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Digital
            </span>
            <span className="text-white"> Creator</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-2xl md:text-3xl lg:text-4xl text-gray-300 mb-12 font-light max-w-4xl mx-auto leading-relaxed">
            Crafting <span className="text-blue-300 font-semibold">exceptional experiences</span> through 
            innovative design and cutting-edge development
          </p>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-16 leading-relaxed">
            A passionate frontend developer with 5+ years of experience creating beautiful, 
            performant, and user-focused web applications that drive real results.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-6">
            <button className="group px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 
                             text-white font-semibold text-lg transition-all duration-300 
                             hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30 
                             active:scale-95">
              <span className="flex items-center gap-3">
                Let's Connect
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </span>
            </button>
            
            <button className="px-8 py-4 rounded-full border-2 border-gray-700 
                             text-gray-300 font-semibold text-lg transition-all duration-300 
                             hover:bg-white/5 hover:border-blue-500/50 hover:text-white 
                             hover:scale-105 backdrop-blur-xl">
              Explore Projects
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="relative z-10 py-32 px-4 md:px-8 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="The person behind the code" />
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image with Effects */}
            <div className="relative">
              <div 
                ref={aboutImageRef}
                className="relative rounded-3xl overflow-hidden aspect-[3/4] 
                         border-2 border-gray-800 group cursor-pointer"
                style={{
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
                }}
              >
                <img 
                  src="data:image/jpeg;base64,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"
                  alt="Anurag Singh Kushwaha"
                  className="w-full h-full object-cover object-top opacity-90 transition-transform duration-700 group-hover:scale-110"
                />
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'radial-gradient(circle, transparent 20%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.6))'
                  }}
                ></div>
                
                {/* Glow effect */}
                <div 
                  className="absolute inset-0 opacity-30 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at 50% 40%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)',
                    animation: 'gentleGlow 8s ease-in-out infinite',
                    mixBlendMode: 'screen'
                  }}
                ></div>
              </div>
              
              {/* Floating badges */}
              <div className="absolute -bottom-6 -left-6 px-6 py-4 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-900/50 backdrop-blur-xl border border-gray-700">
                <div className="text-3xl font-bold text-blue-300">5+</div>
                <div className="text-sm text-gray-300">Years Experience</div>
              </div>
              
              <div className="absolute -top-6 -right-6 px-6 py-4 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-900/50 backdrop-blur-xl border border-gray-700">
                <div className="text-3xl font-bold text-purple-300">50+</div>
                <div className="text-sm text-gray-300">Projects</div>
              </div>
            </div>

            {/* Content Side */}
            <div>
              <GlowCard hover={false}>
                <h3 className="text-4xl md:text-5xl font-bold mb-8">
                  <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                    About Me
                  </span>
                </h3>
                
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  I'm a <span className="text-blue-300 font-semibold">frontend developer</span> with a deep passion for 
                  creating beautiful, performant, and user-centric web experiences. My journey in technology began 
                  with a curiosity about how things work, which has evolved into a career focused on innovative 
                  solutions.
                </p>
                
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  I believe in the power of clean code and thoughtful design. Every project is an opportunity to 
                  solve problems creatively while maintaining the highest standards of quality and performance.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0 border border-blue-500/30">
                      <span className="text-2xl">🎨</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">Design & UX</h3>
                      <p className="text-gray-400">Creating intuitive and engaging user interfaces</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center flex-shrink-0 border border-purple-500/30">
                      <span className="text-2xl">⚡</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">Performance</h3>
                      <p className="text-gray-400">Optimizing for speed and efficiency</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500/20 to-blue-500/20 flex items-center justify-center flex-shrink-0 border border-pink-500/30">
                      <span className="text-2xl">🚀</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">Innovation</h3>
                      <p className="text-gray-400">Embracing new technologies and approaches</p>
                    </div>
                  </div>
                </div>
              </GlowCard>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section ref={statsRef} className="relative z-10 py-20 px-4 md:px-8 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <GlowCard key={i} className="text-center p-8">
                <div 
                  className="stat-number text-5xl md:text-6xl font-black mb-3"
                  data-target={stat.number}
                  data-suffix={stat.suffix}
                  style={{
                    background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.accent} 100%)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  {stat.number}{stat.suffix}
                </div>
                <div className="text-gray-400 text-lg font-medium">{stat.label}</div>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* MY JOURNEY SECTION */}
      <section className="relative z-10 py-32 px-4 md:px-8 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="My educational and professional path" />
          
          <div ref={timelineRef} className="space-y-12">
            {timeline.map((item, i) => (
              <div key={i} className="relative pl-16 lg:pl-24">
                {/* Timeline line */}
                {i !== timeline.length - 1 && (
                  <div className="absolute left-8 lg:left-12 top-20 bottom-0 w-1 bg-gradient-to-b from-blue-500/50 to-transparent"></div>
                )}
                
                {/* Timeline dot */}
                <div className="absolute left-6 lg:left-10 top-8 w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-lg border-4 border-gray-950 z-20">
                  {item.icon}
                </div>
                
                {/* Timeline card */}
                <GlowCard className="hover:translate-x-2 transition-transform duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30">
                          <span className="text-blue-300 text-sm font-semibold">{item.year}</span>
                        </div>
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-lg text-purple-300 mb-4">{item.company}</p>
                      <p className="text-gray-300 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </GlowCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="relative z-10 py-32 px-4 md:px-8 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Core principles that guide my work" />
          
          <div ref={valuesRef} className="grid md:grid-cols-2 gap-8">
            {values.map((value, i) => (
              <GlowCard key={i} className="hover:translate-y-[-5px] transition-transform duration-300">
                <div className="text-5xl mb-6">{value.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-gray-300 leading-relaxed">{value.description}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK SECTION */}
      <section className="relative z-10 py-32 px-4 md:px-8 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Technologies I work with" />
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Frontend */}
            <GlowCard>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/10 flex items-center justify-center border border-blue-500/30">
                  <span className="text-2xl">⚛️</span>
                </div>
                <h3 className="text-2xl font-bold text-white">Frontend</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {techStack.frontend.map((tech, i) => (
                  <span 
                    key={i}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-blue-500/10 
                             border border-blue-500/30 text-blue-200 text-sm transition-all duration-300
                             hover:bg-blue-500/30 hover:scale-105 hover:border-blue-400/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </GlowCard>
            
            {/* Tools */}
            <GlowCard>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/10 flex items-center justify-center border border-purple-500/30">
                  <span className="text-2xl">🔧</span>
                </div>
                <h3 className="text-2xl font-bold text-white">Tools</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {techStack.tools.map((tech, i) => (
                  <span 
                    key={i}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-purple-500/10 
                             border border-purple-500/30 text-purple-200 text-sm transition-all duration-300
                             hover:bg-purple-500/30 hover:scale-105 hover:border-purple-400/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </GlowCard>
            
            {/* Learning */}
            <GlowCard>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-500/10 flex items-center justify-center border border-pink-500/30">
                  <span className="text-2xl">📚</span>
                </div>
                <h3 className="text-2xl font-bold text-white">Learning</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {techStack.learning.map((tech, i) => (
                  <span 
                    key={i}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-500/20 to-pink-500/10 
                             border border-pink-500/30 text-pink-200 text-sm transition-all duration-300
                             hover:bg-pink-500/30 hover:scale-105 hover:border-pink-400/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </GlowCard>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-5xl">
          <h2 className="text-6xl md:text-8xl font-black mb-12 tracking-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Build
            </span>
            <br />
            <span className="text-white">Something Amazing</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-16 max-w-3xl mx-auto leading-relaxed">
            Have a project in mind or want to discuss opportunities? Let's connect and create something extraordinary together.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group px-12 py-6 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 
                             text-white font-semibold text-xl transition-all duration-300 
                             hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30 
                             active:scale-95">
              <span className="flex items-center gap-4">
                Get In Touch
                <span className="group-hover:translate-x-2 transition-transform text-2xl">→</span>
              </span>
            </button>
            
            <button className="px-12 py-6 rounded-full border-2 border-gray-700 
                             text-gray-300 font-semibold text-xl transition-all duration-300 
                             hover:bg-white/5 hover:border-blue-500/50 hover:text-white 
                             hover:scale-105 backdrop-blur-xl">
              Download Resume
            </button>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes gentleGlow {
          0%, 100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.4;
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
};

export default Agence;