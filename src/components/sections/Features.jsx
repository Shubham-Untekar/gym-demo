import { Dumbbell, HeartPulse, Activity, Trophy } from 'lucide-react';
import { SectionWrapper } from '../ui/SectionWrapper';

const features = [
  {
    icon: <Dumbbell className="w-10 h-10 text-brand-red" />,
    title: 'Elite Equipment',
    description: 'Train with top-tier modern machines and free weights designed for maximum performance.'
  },
  {
    icon: <HeartPulse className="w-10 h-10 text-brand-blue" />,
    title: 'Expert Coaches',
    description: 'Our certified trainers build customized plans to help you smash your fitness goals.'
  },
  {
    icon: <Activity className="w-10 h-10 text-brand-red" />,
    title: 'High-Intensity Flow',
    description: 'Experience structured, high-energy classes that push your limits and burn fat fast.'
  },
  {
    icon: <Trophy className="w-10 h-10 text-brand-blue" />,
    title: 'Proven Results',
    description: 'Join a community of athletes who have completely transformed their health and physique.'
  }
];

export const Features = () => {
  return (
    <SectionWrapper id="features" bgVariant="secondary">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="gsap-reveal text-4xl md:text-5xl font-header font-bold uppercase tracking-wide mb-6">
            Why Train With <span className="text-brand-red">Us</span>
          </h2>
          <p className="gsap-reveal text-gray-400 text-lg leading-relaxed">
            We don't just offer space to lift. We provide a premium environment engineered for real results, discipline, and community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="gsap-reveal bg-bg-surface p-8 rounded-2xl border border-gray-800 hover:border-brand-red/50 transition-colors duration-300 group"
            >
              <div className="mb-6 inline-flex p-4 rounded-xl bg-bg-main group-hover:scale-110 transition-transform duration-300 ease-in-out">
                {feature.icon}
              </div>
              <h3 className="text-xl font-header font-bold uppercase mb-4 text-white">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed font-medium">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
