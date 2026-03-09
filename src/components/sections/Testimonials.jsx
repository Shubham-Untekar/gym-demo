import { SectionWrapper } from '../ui/SectionWrapper';

const testimonials = [
  {
    name: "Marcus T.",
    role: "Member since 2022",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2940&auto=format&fit=crop", // placeholder
    quote: "The atmosphere here is unmatched. It's intense, focused, and everyone wants to see you succeed. I've broken every personal record since joining.",
    highlight: "text-brand-red"
  },
  {
    name: "Sarah J.",
    role: "Member since 2023",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1520&auto=format&fit=crop", // placeholder
    quote: "I was intimidated at first, but the coaches made everything accessible. The HIIT programs completely transformed my stamina and physique.",
    highlight: "text-brand-blue"
  },
  {
    name: "David M.",
    role: "Member since 2021",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop", // placeholder
    quote: "Iron Pulse has the best equipment in the city. If you are serious about powerlifting, there is literally no better facility.",
    highlight: "text-gray-400"
  }
];

export const Testimonials = () => {
  return (
    <SectionWrapper id="testimonials" bgVariant="main">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="gsap-reveal text-4xl md:text-5xl font-header font-bold uppercase tracking-wide mb-6">
            Real <span className="text-brand-blue">Transformations</span>
          </h2>
          <p className="gsap-reveal text-gray-400 text-lg leading-relaxed">
            Don't just take our word for it. Hear from the athletes who grind day in and day out on our floor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className="gsap-reveal bg-bg-surface p-8 md:p-10 rounded-2xl border border-gray-800 relative group hover:border-brand-blue/30 transition-colors"
            >
              {/* Quote Mark */}
              <div className="absolute top-6 right-8 text-8xl font-header font-black text-white/[0.03] select-none pointer-events-none group-hover:text-brand-blue/5 transition-colors">
                "
              </div>
              
              <div className="mb-8">
                {/* Visual Stars */}
                <div className="flex gap-1 mb-6 text-brand-red">
                  {[...Array(5)].map((_, i) => (
                     <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" /></svg>
                  ))}
                </div>
                <p className="text-xl text-gray-300 font-medium leading-relaxed italic relative z-10">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <div 
                  className="w-14 h-14 rounded-full bg-cover bg-center border-2 border-gray-700"
                  style={{ backgroundImage: `url(${t.image})` }}
                ></div>
                <div>
                  <h4 className={`font-header font-bold uppercase tracking-wider text-xl ${t.highlight}`}>{t.name}</h4>
                  <p className="text-gray-500 font-medium text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
