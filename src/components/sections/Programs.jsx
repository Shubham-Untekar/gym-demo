import { SectionWrapper } from '../ui/SectionWrapper';
import { Button } from '../ui/Button';

const programs = [
  {
    title: 'Powerlifting',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop',
    desc: 'Build raw strength with our focused powerlifting methodology.',
    color: 'group-hover:text-brand-red'
  },
  {
    title: 'HIIT Burn',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1520&auto=format&fit=crop',
    desc: 'High-intensity interval training designed to maximize fat loss and stamina.',
    color: 'group-hover:text-brand-blue'
  },
  {
    title: 'Hypertrophy',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop',
    desc: 'Sculpt your physique with advanced bodybuilding techniques.',
    color: 'group-hover:text-orange-500'
  }
];

export const Programs = () => {
  return (
    <SectionWrapper id="programs" bgVariant="main">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-6">
          <div className="max-w-xl">
            <h2 className="gsap-reveal text-4xl md:text-5xl font-header font-bold uppercase tracking-wide mb-6">
              Training <span className="text-brand-blue">Programs</span>
            </h2>
            <p className="gsap-reveal text-gray-400 text-lg leading-relaxed">
              Explore our specialized training tracks, each built by professional coaches to target specific fitness goals.
            </p>
          </div>
          <div className="gsap-reveal">
            <Button variant="outline">View All Programs</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div 
              key={index} 
              className="gsap-reveal group relative h-[500px] rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Image Background */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                style={{ backgroundImage: `url(${program.image})` }}
              ></div>
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-main via-bg-main/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className={`text-3xl font-header font-bold uppercase mb-3 text-white transition-colors duration-300 ${program.color}`}>
                  {program.title}
                </h3>
                <p className="text-gray-300 font-medium mb-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out delay-75">
                  {program.desc}
                </p>
                <div className="overflow-hidden">
                  <span className="inline-block translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out font-header font-bold text-sm tracking-widest uppercase text-white pb-1 border-b-2 border-brand-red">
                    Explore Program →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </SectionWrapper>
  );
};
