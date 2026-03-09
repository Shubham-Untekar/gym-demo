import { SectionWrapper } from '../ui/SectionWrapper';
import { Button } from '../ui/Button';

export const About = () => {
  return (
    <SectionWrapper id="about" bgVariant="secondary" className="py-0 md:py-0">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Image Side */}
        <div 
          className="gsap-reveal bg-cover bg-center min-h-[400px] lg:min-h-full"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1470&auto=format&fit=crop')" }}
        >
          {/* Subtle Overlay */}
          <div className="w-full h-full bg-bg-main/20"></div>
        </div>

        {/* Content Side */}
        <div className="flex flex-col justify-center p-8 md:p-16 lg:p-24 bg-bg-surface border-l border-gray-800">
          <h2 className="gsap-reveal text-4xl md:text-5xl font-header font-bold uppercase tracking-wide mb-8">
            Built For <span className="text-brand-red">Excellence</span>
          </h2>
          
          <div className="gsap-reveal space-y-6 text-gray-400 text-lg leading-relaxed mb-10">
            <p>
              Iron Pulse Fitness isn't just a place to work out. It's a proving ground. Founded with the belief that true strength is built through discipline, we provide the ultimate environment for those serious about their results.
            </p>
            <p>
              Whether you are a beginner looking to take back control of your health, or a seasoned athlete pushing past plateaus, our state-of-the-art facility and expert coaching staff are here to support your journey.
            </p>
          </div>

          {/* Stats */}
          <div className="gsap-reveal grid grid-cols-3 gap-6 mb-12 border-t border-gray-800 pt-8 mt-4">
            <div>
              <div className="text-3xl md:text-4xl font-header font-bold text-white mb-2">15k<span className="text-brand-blue">+</span></div>
              <div className="text-sm text-gray-500 uppercase font-semibold tracking-wider">Members</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-header font-bold text-white mb-2">50<span className="text-brand-red">+</span></div>
              <div className="text-sm text-gray-500 uppercase font-semibold tracking-wider">Coaches</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-header font-bold text-white mb-2">24/7</div>
              <div className="text-sm text-gray-500 uppercase font-semibold tracking-wider">Access</div>
            </div>
          </div>

          <div className="gsap-reveal">
            <Button variant="primary">Join The Movement</Button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
