import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const SectionWrapper = ({ 
  children, 
  id, 
  className = '', 
  bgVariant = 'main' // 'main' | 'secondary'
}) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade up and stagger content
      gsap.fromTo(
        '.gsap-reveal',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const backgrounds = {
    main: 'bg-bg-main',
    secondary: 'bg-bg-card',
  };

  return (
    <section 
      id={id}
      ref={sectionRef} 
      className={`py-24 md:py-32 relative overflow-hidden ${backgrounds[bgVariant]} ${className}`}
    >
      {children}
    </section>
  );
};
