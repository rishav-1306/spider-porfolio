import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Reuse our hero assets for the dual-identity mask effect prototype
import imgSpiderman from '../assets/spiderman/20260407_055437.png';
import imgMan from '../assets/man/1775519899126.png';

gsap.registerPlugin(ScrollTrigger);

const TECH_ICONS = {
  Java: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#F89820]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
      <line x1="6" y1="1" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="4" />
      <line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  ),
  Python: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#3776AB]" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 6.02 6.03 6.02 6.03l.01 1.83H12V9H6.03S2 9 2 14.5c0 5.5 3.5 6 3.5 6h1.83v-2.17c0-2.17 2.17-2.17 2.17-2.17h4.33s3.5 0 3.5-3.5V6.03S17.33 2 12 2zm-2.83 2.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm5.66 12.83a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm1.67-6.8H12V9.33h5.97s4 0 4-5.5C22-1.67 18.5-2 18.5-2h-1.83v2.17c0 2.17-2.17 2.17-2.17 2.17h-4.33s-3.5 0-3.5 3.5V13.5s-.67 4.5 4.66 4.5h3.67c2.17 0 2.17-2.17 2.17-2.17V12.5a2 2 0 0 0-2-2z"/>
    </svg>
  ),
  JavaScript: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#F7DF1E]" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" />
      <text x="5" y="16" fill="black" fontSize="11" fontWeight="extrabold" fontFamily="sans-serif">JS</text>
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#3178C6]" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" />
      <text x="5" y="16" fill="white" fontSize="11" fontWeight="extrabold" fontFamily="sans-serif">TS</text>
    </svg>
  ),
  'React.js': (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#61DAFB]" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(30 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(90 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(150 12 12)" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  ),
  'Next.js': (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="11" fill="black" stroke="currentColor" strokeWidth="1" />
      <path d="M16 16.5L9.5 8H8v8h1.5v-5.5l5.5 7.5h1z" />
    </svg>
  ),
  'Node.js': (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#339933]" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L4 6.5v9L12 20l8-4.5v-9L12 2zm-1 14.5l-4.5-2.5V9.5L11 7v9.5zm6.5-2.5l-4.5 2.5V7l4.5 2.5v4.5z" />
    </svg>
  ),
  'Express.js': (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 9h4M8 12h3M8 15h4" />
      <path d="M16 9l-2 6 2 0" />
    </svg>
  ),
  Django: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#092E20]" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" />
      <text x="4" y="16.5" fill="white" fontSize="12" fontWeight="extrabold" fontFamily="serif" letterSpacing="-0.5">dj</text>
    </svg>
  ),
  PostgreSQL: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#4169E1]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      <path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6" />
      <path d="M12 5v15" strokeDasharray="2 2" />
    </svg>
  ),
  MySQL: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#00758F]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v5c0 1.5 3.5 2.5 8 2.5s8-1 8-2.5V6" />
      <path d="M4 11v5c0 1.5 3.5 2.5 8 2.5s8-1 8-2.5v-5" />
    </svg>
  ),
  HTML5: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#E34F26]" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 2l1.6 17.8L12 22l7.4-2.2L21 2h-18zm13.7 6.1h-6.3l.1 1.6h6.1l-.6 6L12 17l-3.8-1.2-.2-2.5h1.8l.1 1.2 2.1.6 2.1-.6.2-2.4H8.4L8 6.1h9.1l-.4 2z" />
    </svg>
  ),
  CSS3: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#1572B6]" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 2l1.6 17.8L12 22l7.4-2.2L21 2h-18zm13.7 6.1h-6.3l.1 1.6h6.1l-.6 6L12 17l-3.8-1.2-.2-2.5h1.8l.1 1.2 2.1.6 2.1-.6.2-2.4H8.4L8 6.1h9.1l-.4 2z" />
    </svg>
  ),
  TensorFlow: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#FF9E0F]" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2.5L4 7v10l8 4.5 8-4.5V7l-8-4.5zM11 16V8h2v8h-2z" />
    </svg>
  ),
  PyTorch: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#EE4C2C]" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 12l10 10 10-10L12 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z" />
    </svg>
  ),
  FastAPI: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#009688]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor" />
    </svg>
  ),
  CNNs: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#9C27B0]" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
      <circle cx="6" cy="6" r="2.5" fill="currentColor" />
      <circle cx="6" cy="18" r="2.5" fill="currentColor" />
      <circle cx="18" cy="12" r="2.5" fill="currentColor" />
      <line x1="8.5" y1="7.25" x2="15.5" y2="10.75" stroke="currentColor" strokeWidth="1.5" />
      <line x1="8.5" y1="16.75" x2="15.5" y2="13.25" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  'Computer Vision': (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#00BCD4]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.137 20.162 22 16.418 22 12c0-5.523-4.478-10-10-10z" />
    </svg>
  ),
  'VS Code': (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#007ACC]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 6L6 22M2 18L18 2M22 18L6 2M2 6l16 16" />
    </svg>
  ),
  Postman: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#FF6C37]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 22h20L12 2z" />
      <circle cx="12" cy="14" r="3" />
    </svg>
  ),
  'MongoDB Atlas': (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#47A248]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2S6 7 6 12s6 10 6 10 6-5 6-10-6-10-6-10z" />
      <path d="M12 2v20" />
    </svg>
  ),
  Jupyter: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#F37626]" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" />
      <ellipse cx="12" cy="12" rx="10" ry="3" transform="rotate(-30 12 12)" />
    </svg>
  ),
  Roboflow: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#5D3FD3]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 8V5a2 2 0 012-2h3M16 3h3a2 2 0 012 2v3M21 16v3a2 2 0 01-2 2h-3M8 21H5a2 2 0 01-2-2v-3" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
    </svg>
  ),
  TensorBoard: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#FFA000]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  'Chrome DevTools': (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#4285F4]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8a4 4 0 100 8M12 2v6" />
    </svg>
  )
};

export default function About() {
  const sectionRef = useRef(null);
  const textContainerRef = useRef(null);
  const imageContainerRef = useRef(null);
  const maskRef = useRef(null);

  // 1. ScrollTrigger entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create a timeline bound to the scroll position
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%", // triggers when the top of the section hits 75% of the viewport height
          toggleActions: "play none none reverse" // play forwards on scroll down, reverse on scroll out
        }
      });

      // Select all text lines that have the 'stagger-reveal' class
      const textElements = textContainerRef.current.querySelectorAll('.stagger-reveal');
      
      // Select the image container
      const imgElement = imageContainerRef.current;

      tl.fromTo(imgElement, 
        { opacity: 0, x: -50 }, 
        { opacity: 1, x: 0, duration: 1.2, ease: "power3.out" }
      )
      .fromTo(textElements, 
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: "power3.out" },
        "-=0.8" // start before image is fully in
      );
      
    }, sectionRef);

    return () => ctx.revert(); // clean up ScrollTrigger
  }, []);

  // 2. Interactive Spotlight Mask
  const handleMouseMove = (e) => {
    if (!imageContainerRef.current) return;
    
    // Get mouse position relative to the image container
    const rect = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Use GSAP to smoothly lerp the mask center
    gsap.to(maskRef.current, {
      '--x': `${x}%`,
      '--y': `${y}%`,
      duration: 0.4,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = () => {
    // Return to default center position smoothly
    gsap.to(maskRef.current, {
      '--x': '50%',
      '--y': '50%',
      duration: 0.8,
      ease: 'power3.out'
    });
  };

  return (
    <section 
    id='about'
      ref={sectionRef} 
      className="relative w-full min-h-screen bg-black flex items-center justify-center py-24 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      {/* Background Ambience Layer */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-900/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiIvPjwvc3ZnPg==')] opacity-30 mix-blend-overlay" />
      </div>

      <div className="max-w-[90rem] w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center relative z-10">
        
        {/* Left Column: Interactive Portrait */}
        <div 
          ref={imageContainerRef}
          className="relative w-full aspect-[4/5] max-w-md mx-auto lg:max-w-none rounded-2xl overflow-hidden cursor-crosshair group shadow-2xl border border-white/5"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ transform: 'translateZ(0)' }} // Hardware acceleration
        >
          {/* Base Layer: Developer Portrait (Moody/Dark) */}
          <img 
            src={imgMan} 
            alt="Rishav Singh - AI & MERN Stack Engineer Portrait" 
            className="absolute inset-0 w-full h-full object-cover object-center grayscale opacity-60 mix-blend-luminosity brightness-75 transition-all duration-700 group-hover:scale-105"
          />

          {/* Masked Overlay: Superhero Persona (Vibrant) */}
          <div 
            ref={maskRef}
            className="absolute inset-0 w-full h-full"
            style={{
              '--x': '50%',
              '--y': '50%',
              // The polygon logic simulates a circular spotlight reveal
              // For a soft glowing edge, clip-path doesn't support blur inherently, but this acts perfectly as the mask.
              clipPath: 'circle(15% at var(--x) var(--y))'
            }}
          >
            <img 
              src={imgSpiderman} 
              alt="Rishav Singh - Computer Vision Developer Specialization" 
              className="absolute inset-0 w-full h-full object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-[2s] ease-out"
            />
            
            {/* Inner spotlight glow matched inside the mask */}
            <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/80" />
          </div>

          {/* Interaction Hint Overlay */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
             <div className="w-24 h-24 rounded-full border border-white/20 scale-150 animate-ping absolute" />
          </div>
        </div>

        {/* Right Column: Story & Details */}
        <div ref={textContainerRef} className="flex flex-col justify-center space-y-8">
          
          <div className="overflow-hidden">
            <span className="stagger-reveal text-red-500 font-mono text-xs tracking-[0.3em] uppercase block mb-3 font-bold">
              // Deep Learning & Web Engineering Specialist
            </span>
            <h2 className="stagger-reveal text-5xl md:text-6xl font-bold tracking-tighter text-white font-sans leading-tight">
              The Dual <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-purple-500 font-serif italic pr-4">Expertise</span>
            </h2>
          </div>

          <div className="overflow-hidden">
            <p className="stagger-reveal text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-xl">
              There are two dimensions to my engineering: the complex intelligence of Deep Learning, and the interactive speed of Full-Stack Web Development. I build computer vision models that analyze complex industrial datasets, while crafting highly responsive, real-time MERN stack systems. Bridging logic-driven artificial intelligence with modern web experiences is my superpower.
            </p>
          </div>

          {/* Quote Block */}
          <div className="overflow-hidden">
            <blockquote className="stagger-reveal border-l-2 border-red-500/50 pl-6 py-1">
              <p className="text-xl md:text-2xl text-gray-200 font-serif italic">
                “Intelligence builds the framework. <br /> Creativity breaks the boundaries.”
              </p>
            </blockquote>
          </div>

          {/* Skill Categories Grid */}
          <div className="stagger-reveal border-t border-white/10 pt-6 max-w-xl">
            <h3 className="text-sm font-semibold tracking-[0.2em] uppercase text-white mb-4">Core Skill Inventory</h3>
            <div className="space-y-4">
              {[
                { category: 'Languages', items: ['Java', 'Python', 'JavaScript', 'TypeScript'] },
                { category: 'Web & Databases', items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Django', 'PostgreSQL', 'MySQL', 'HTML5', 'CSS3'] },
                { category: 'AI/ML & Frameworks', items: ['TensorFlow', 'PyTorch', 'FastAPI', 'CNNs', 'Computer Vision'] },
                { category: 'Tools', items: ['GitHub', 'VS Code', 'Postman', 'MongoDB Atlas', 'Jupyter', 'Roboflow', 'TensorBoard', 'Chrome DevTools'] }
              ].map((group, idx) => (
                <div key={idx} className="flex flex-col md:flex-row md:items-start gap-2 md:gap-4 pb-2 last:pb-0">
                  <span className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider min-w-[140px] pt-1.5">{group.category}</span>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item, i) => (
                      <span key={i} className="flex items-center space-x-1.5 text-xs px-2.5 py-1.5 bg-white/[0.03] border border-white/5 rounded-xl text-gray-300 font-medium transition-all duration-300 hover:border-red-500/30 hover:bg-red-500/5 hover:text-white select-none">
                        {TECH_ICONS[item] || (
                          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                          </svg>
                        )}
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}
