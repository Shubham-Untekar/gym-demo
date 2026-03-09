import { Check } from 'lucide-react';
import { SectionWrapper } from '../ui/SectionWrapper';
import { Button } from '../ui/Button';

const plans = [
  {
    name: 'Starter',
    price: '1999',
    period: '/month',
    desc: 'Perfect for beginners looking to start their fitness journey.',
    features: [
      'Full Gym Access (Open Hours)',
      'Basic Equipment Orientation',
      'Locker Room Access',
      '1 Free Guest Pass/Mo'
    ],
    highlight: false,
    btnVariant: 'outline'
  },
  {
    name: 'Pro',
    price: '3499',
    period: '/month',
    desc: 'For serious athletes who need premium equipment and classes.',
    features: [
      '24/7 Gym Access',
      'Unlimited Group Classes (HIIT, Spin)',
      'Advanced Recovery Zone Access',
      'Free Protein Shake per Visit',
      'Priority Support'
    ],
    highlight: true,
    btnVariant: 'primary'
  },
  {
    name: 'Elite',
    price: '5999',
    period: '/month',
    desc: 'The ultimate package including personalized coaching.',
    features: [
      'Everything in Pro Plan',
      '4 Personal Training Sessions/Mo',
      'Custom Nutrition Plan',
      'Dedicated Locker',
      'Monthly Bodyscan Analysis'
    ],
    highlight: false,
    btnVariant: 'outline'
  }
];

export const Pricing = () => {
  return (
    <SectionWrapper id="pricing" bgVariant="secondary">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="gsap-reveal text-4xl md:text-5xl font-header font-bold uppercase tracking-wide mb-6">
            Membership <span className="text-brand-red">Plans</span>
          </h2>
          <p className="gsap-reveal text-gray-400 text-lg leading-relaxed">
            No hidden fees. No complicated contracts. Just straightforward plans designed to fit your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={`gsap-reveal relative flex flex-col p-8 md:p-10 rounded-2xl bg-bg-surface border ${
                plan.highlight 
                  ? 'border-brand-red transform md:-translate-y-4 shadow-[0_0_40px_rgba(255,46,46,0.15)] z-10' 
                  : 'border-gray-800 hover:border-gray-600'
              } transition-all duration-300`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-red text-white font-header font-bold uppercase tracking-widest text-xs py-2 px-6 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8 border-b border-gray-800 pb-8">
                <h3 className="text-2xl font-header font-bold uppercase text-white mb-4">{plan.name}</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-header font-black tracking-tighter text-white">₹{plan.price}</span>
                  <span className="text-gray-500 font-medium">{plan.period}</span>
                </div>
                <p className="text-gray-400 font-medium leading-relaxed">{plan.desc}</p>
              </div>

              <div className="flex-grow mb-10">
                <ul className="space-y-4">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-4">
                      <Check className={`w-5 h-5 shrink-0 mt-0.5 ${plan.highlight ? 'text-brand-red' : 'text-brand-blue'}`} />
                      <span className="text-gray-300 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto">
                <Button variant={plan.btnVariant} className="w-full">
                  Choose {plan.name}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
