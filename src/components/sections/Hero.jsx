import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Button } from '../ui/Button';

export const Hero = () => {
  const heroRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline for initial hero sequence
      const tl = gsap.timeline();
      
      tl.to('.hero-overlay', {
        opacity: 0.6,
        duration: 2,
        ease: 'power2.inOut'
      })
      .fromTo('.hero-text-split', 
        { y: 100, opacity: 0, rotationX: -20 },
        { y: 0, opacity: 1, rotationX: 0, duration: 1.2, stagger: 0.15, ease: 'power4.out' },
        "-=1.5"
      )
      .fromTo('.hero-btn',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'back.out(1.7)' },
        "-=0.6"
      );
    }, heroRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed scale-105"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2940&auto=format&fit=crop')" }}
      ></div>
      <div className="hero-overlay absolute inset-0 z-0 bg-bg-main opacity-90 transition-opacity"></div>
      
      {/* Texture / Grain (Optional subtle effect) */}
      <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay pointer-events-none" 
           style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center flex flex-col items-center">
        
        {/* Main Headline */}
        <div className="overflow-hidden mb-4">
          <h1 className="hero-text-split text-5xl md:text-7xl lg:text-8xl font-header font-bold uppercase tracking-tighter text-white drop-shadow-2xl">
            Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-orange-500">Strength</span>
          </h1>
        </div>
        <div className="overflow-hidden mb-6">
          <h1 className="hero-text-split text-5xl md:text-7xl lg:text-8xl font-header font-bold uppercase tracking-tighter text-white drop-shadow-2xl">
            Forge <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-cyan-400">Discipline</span>
          </h1>
        </div>
        
        {/* Subtitle */}
        <div className="overflow-hidden mb-12 max-w-2xl">
          <p className="hero-text-split text-lg md:text-xl text-gray-300 font-medium leading-relaxed drop-shadow-lg">
            Helping you build strength, discipline, and a healthier lifestyle through modern high-intensity training. Join the movement.
          </p>
        </div>
        
        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto justify-center">
          <div className="hero-btn">
            <Button variant="primary" size="lg" className="w-full sm:w-auto text-xl">
              Start Your Free Trial
            </Button>
          </div>
          <div className="hero-btn">
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-xl bg-bg-main/50 backdrop-blur-sm hover:border-brand-blue">
              View Programs
            </Button>
          </div>
        </div>


      </div>
    </section>
  );
};
