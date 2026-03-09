import { SectionWrapper } from '../ui/SectionWrapper';
import { Button } from '../ui/Button';

export const Contact = () => {
  return (
    <SectionWrapper id="contact" bgVariant="secondary" className="relative pb-0 border-b-0">
      
      {/* Background graphic */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-red/5 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* CTA Text Side */}
          <div className="flex flex-col justify-center">
            <h2 className="gsap-reveal text-5xl md:text-6xl font-header font-black uppercase tracking-tighter mb-6">
              Ready To <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-orange-500">
                Commit?
              </span>
            </h2>
            <p className="gsap-reveal text-gray-400 text-lg md:text-xl leading-relaxed mb-10 max-w-lg font-medium">
              Stop waiting for the perfect moment. Take action today. Claim your 3-day free trial and experience the difference of a true athlete's facility.
            </p>
            
            <div className="gsap-reveal space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-bg-surface rounded-full flex items-center justify-center border border-gray-800 text-brand-red font-header font-bold text-xl">
                  1
                </div>
                <div>
                  <h4 className="font-header font-bold text-lg uppercase text-white">Fill Details</h4>
                  <p className="text-gray-500 text-sm">Secure your spot online.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-bg-surface rounded-full flex items-center justify-center border border-gray-800 text-brand-blue font-header font-bold text-xl">
                  2
                </div>
                <div>
                  <h4 className="font-header font-bold text-lg uppercase text-white">Tour & Lift</h4>
                  <p className="text-gray-500 text-sm">Get access and check the vibe.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="gsap-reveal">
            <div className="bg-bg-surface p-8 md:p-12 rounded-2xl border border-gray-800 shadow-2xl">
              <h3 className="text-2xl font-header font-bold uppercase text-white mb-8 border-b border-gray-800 pb-4">
                Start Free Trial
              </h3>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-header font-bold uppercase tracking-wider text-gray-500">First Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-bg-main border border-gray-800 focus:border-brand-red rounded-none px-4 py-3 outline-none text-white font-medium transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-header font-bold uppercase tracking-wider text-gray-500">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-bg-main border border-gray-800 focus:border-brand-red rounded-none px-4 py-3 outline-none text-white font-medium transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-header font-bold uppercase tracking-wider text-gray-500">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full bg-bg-main border border-gray-800 focus:border-brand-red rounded-none px-4 py-3 outline-none text-white font-medium transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-header font-bold uppercase tracking-wider text-gray-500">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full bg-bg-main border border-gray-800 focus:border-brand-blue rounded-none px-4 py-3 outline-none text-white font-medium transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="pt-4">
                  <Button variant="primary" className="w-full text-lg shadow-[0_10px_40px_rgba(255,46,46,0.3)] hover:shadow-[0_15px_50px_rgba(255,46,46,0.5)]">
                    Claim Access Now
                  </Button>
                </div>
                
                <p className="text-xs text-gray-600 font-medium text-center mt-4">
                  By submitting, you agree to our Terms of Service and Privacy Policy.
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
      
      {/* Visual spacer to overlap with footer nicely */}
      <div className="h-24"></div>
    </SectionWrapper>
  );
};
