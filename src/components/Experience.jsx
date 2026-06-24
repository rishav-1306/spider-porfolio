import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_EVENTS = [
  {
    type: 'experience',
    role: 'Artificial Intelligence Intern',
    company: 'Tata Steel Ltd.',
    period: 'Feb. 2026 – May. 2026',
    location: 'Jamshedpur, IN',
    bullets: [
      'Developing an AI-enabled steel surface defect detection system using computer vision and deep learning to automatically identify manufacturing defects from steel images.',
      'Collected, cleaned, and annotated industrial image datasets to train and validate machine learning models for accurate defect classification and detection.',
      'Built a data processing and inference pipeline for real-time or near-real-time defect analysis to support automated quality control in steel production.',
      'Implemented and optimized deep learning models (e.g., CNN-based architectures) to improve detection accuracy and reduce false positives in quality inspection.'
    ]
  },
  {
    type: 'experience',
    role: 'MERN Stack Intern',
    company: 'Codtech IT Solutions',
    period: 'June. 2025 – Aug. 2025',
    location: 'Hyderabad, IN',
    bullets: [
      'Developed a real-time collaboration tool enabling simultaneous user interaction and live updates using modern web technologies.',
      'Built a real-time chat application implementing instant messaging and dynamic user communication features.',
      'Designed and deployed a Chrome browser extension to enhance user productivity and browser functionality.'
    ]
  },
  {
    type: 'education',
    role: 'Bachelor of Technology in Computer Science & Engineering',
    company: "ITER | Siksha 'O' Anusandhan University",
    period: 'Sept. 2024 – June. 2028',
    location: 'Odisha, India',
    bullets: [
      'Acquiring core foundations in algorithms, database management, software engineering, and artificial intelligence.',
      'Deepening expertise in deep learning frameworks, web API development, and software architecture.'
    ]
  }
];

export default function Experience() {
  const containerRef = useRef(null);
  const lineProgressRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Progress bar scroll animation
      gsap.fromTo(lineProgressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 65%",
            end: "bottom 70%",
            scrub: true
          }
        }
      );

      // 2. Animate timeline cards and bullet nodes
      itemsRef.current.forEach((item, index) => {
        if (!item) return;
        const card = item.querySelector('.timeline-card');
        const dot = item.querySelector('.timeline-dot');
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        });

        tl.fromTo(dot, 
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }
        )
        .fromTo(card,
          { 
            opacity: 0, 
            x: index % 2 === 0 ? -60 : 60 
          },
          { 
            opacity: 1, 
            x: 0, 
            duration: 0.8, 
            ease: "power3.out" 
          },
          "-=0.4"
        );
      });
      
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="experience" 
      ref={containerRef}
      className="relative w-full min-h-screen bg-black py-32 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      {/* Background Ambience Layers */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-purple-900/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-red-900/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="max-w-[90rem] mx-auto w-full relative z-10">
        
        {/* Header Block */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl lg:text-[4.5rem] font-bold tracking-tighter text-white font-sans leading-none drop-shadow-lg mb-4">
              Career <span className="font-serif italic font-light opacity-80 text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-purple-500 pr-2">Chronicle</span>
            </h2>
            <span className="text-xs font-mono text-gray-500 tracking-[0.22em] uppercase block mt-2 font-bold">
              // Professional Experience & Academic Timeline
            </span>
          </div>
          <p className="text-gray-400 font-light tracking-wide text-base md:text-lg max-w-sm mt-6 md:mt-0 leading-relaxed md:text-right">
            Tracing academic milestones and engineering contributions.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative mt-16 max-w-5xl mx-auto">
          
          {/* Vertical Timeline Backbone */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 pointer-events-none" />
          
          {/* Vertical Progress Bar Overlay (Scroll-Animated) */}
          <div 
            ref={lineProgressRef}
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-red-500 via-purple-500 to-red-500 -translate-x-1/2 origin-top pointer-events-none"
          />

          {/* Timeline Nodes */}
          <div className="space-y-16">
            {TIMELINE_EVENTS.map((event, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={index}
                  ref={el => itemsRef.current[index] = el}
                  className={`relative flex flex-col md:flex-row items-stretch md:justify-between w-full min-h-[150px] group`}
                >
                  {/* Glowing Node Dot on Timeline Line */}
                  <div 
                    className="timeline-dot absolute left-8 md:left-1/2 top-8 w-4 h-4 rounded-full bg-black border-2 border-red-500 shadow-[0_0_12px_rgba(239,68,68,0.8)] -translate-x-1/2 z-20 transition-all duration-300 group-hover:border-purple-400 group-hover:scale-125"
                  />

                  {/* Left Side (Desktop: Even item shows content, Odd item shows spacing) */}
                  <div className={`w-full md:w-[45%] flex items-center ${isEven ? 'justify-end order-2 md:order-1' : 'order-1 opacity-0 hidden md:block select-none pointer-events-none'}`}>
                    {isEven && (
                      <TimelineCard event={event} />
                    )}
                  </div>

                  {/* Period badge inside timeline layout for desktop */}
                  <div className="hidden md:flex items-center justify-center w-[10%] text-center z-10 font-mono text-xs text-gray-500 group-hover:text-red-400 transition-colors duration-300 font-bold">
                    {event.period.split('–')[0]}
                  </div>

                  {/* Right Side (Desktop: Odd item shows content, Even item shows spacing) */}
                  <div className={`w-full md:w-[45%] flex items-center ${!isEven ? 'justify-start order-2 md:order-3' : 'order-3 opacity-0 hidden md:block select-none pointer-events-none'}`}>
                    {!isEven && (
                      <TimelineCard event={event} />
                    )}
                  </div>

                  {/* Mobile-only spacing fallback: shift layout left */}
                  <div className="md:hidden w-full pl-16 py-4 order-2">
                    <TimelineCard event={event} />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

function TimelineCard({ event }) {
  return (
    <div className="timeline-card w-full bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-red-500/30 p-6 md:p-8 rounded-2xl backdrop-blur-xl transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.4)] relative overflow-hidden group/card">
      
      {/* Decorative Gradient Background Border Accent */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-red-500 to-purple-500 opacity-30 group-hover/card:opacity-100 transition-opacity duration-500" />
      
      {/* Period for mobile */}
      <div className="md:hidden font-mono text-xs text-red-400 font-bold mb-2">
        {event.period}
      </div>

      <div className="flex justify-between items-start gap-4 mb-4">
        <div>
          <span className="text-red-500 font-mono text-[10px] tracking-[0.2em] uppercase block mb-1">
            // {event.type.toUpperCase()}
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-tight group-hover/card:text-red-400 transition-colors duration-300">
            {event.role}
          </h3>
          <p className="text-gray-300 text-sm font-semibold tracking-wide mt-1">
            {event.company}
          </p>
        </div>
        
        {/* Location / Period Desktop block */}
        <div className="hidden md:block text-right font-mono text-xs text-gray-500">
          <div>{event.location}</div>
          <div className="mt-1 font-semibold text-gray-400">{event.period}</div>
        </div>
      </div>

      {/* Bullet list of details */}
      <ul className="space-y-2.5 text-gray-400 text-sm font-light leading-relaxed">
        {event.bullets.map((bullet, i) => (
          <li key={i} className="flex items-start space-x-2.5">
            <span className="text-red-500 text-xs mt-1">▪</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* Location for mobile */}
      <div className="md:hidden mt-4 text-xs font-mono text-gray-500 text-right">
        📍 {event.location}
      </div>
    </div>
  );
}
