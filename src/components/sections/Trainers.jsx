import { SectionWrapper } from '../ui/SectionWrapper';
import { Instagram, Twitter } from 'lucide-react';

const trainers = [
  {
    name: "Alex Vance",
    role: "Head Coach / Powerlifting",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1374&auto=format&fit=crop",
    bio: "Former national champion with 10+ years experience building raw strength.",
    social: { instagram: "#", twitter: "#" }
  },
  {
    name: "Maya Silva",
    role: "HIIT & Conditioning Specialist",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1469&auto=format&fit=crop",
    bio: "Elite endurance athlete specializing in high-intensity metabolic conditioning.",
    social: { instagram: "#", twitter: "#" }
  },
  {
    name: "Marcus Thorne",
    role: "Hypertrophy & Bodybuilding",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2940&auto=format&fit=crop",
    bio: "Master of muscle mechanics. Focuses on advanced hypertrophy and nutrition.",
    social: { instagram: "#", twitter: "#" }
  }
];

export const Trainers = () => {
  return (
    <SectionWrapper id="trainers" bgVariant="main">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="gsap-reveal text-4xl md:text-5xl font-header font-bold uppercase tracking-wide mb-6">
            Elite <span className="text-brand-blue">Coaches</span>
          </h2>
          <p className="gsap-reveal text-gray-400 text-lg leading-relaxed">
            Our coaching staff isn't just certified. They are active athletes who practice what they preach. Train with the best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer, idx) => (
            <div 
              key={idx}
              className="gsap-reveal group relative overflow-hidden rounded-2xl aspect-[3/4]"
            >
              {/* Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${trainer.image})`, filter: 'grayscale(50%) contrast(1.1)' }}
              ></div>
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-main via-bg-main/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end transform transition-transform duration-500 ease-out translate-y-8 group-hover:translate-y-0">
                <h3 className="text-3xl font-header font-bold uppercase text-white mb-2">{trainer.name}</h3>
                <p className="text-brand-blue font-bold tracking-wider uppercase text-sm mb-4">{trainer.role}</p>
                
                <p className="text-gray-300 font-medium leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {trainer.bio}
                </p>
                
                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 text-white">
                  <a href={trainer.social.instagram} className="hover:text-brand-red transition-colors">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href={trainer.social.twitter} className="hover:text-brand-blue transition-colors">
                    <Twitter className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
