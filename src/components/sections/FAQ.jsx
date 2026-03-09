import { useState } from 'react';
import { SectionWrapper } from '../ui/SectionWrapper';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Do you offer a free trial?",
    answer: "Yes, we offer a 3-day free trial pass for local residents. You'll get full gym access and one complementary group class to experience our facility."
  },
  {
    question: "What are the staffed hours vs 24/7 access?",
    answer: "Staffed hours are 6 AM to 10 PM on weekdays, and 8 AM to 8 PM on weekends. Pro and Elite members receive a key fob for 24/7 unstaffed access."
  },
  {
    question: "Are personal training sessions included?",
    answer: "Our Elite plan includes 4 personal training sessions per month. For Starter and Pro plans, personal training can be purchased as an add-on."
  },
  {
    question: "Do you have locker rooms and showers?",
    answer: "Yes, we have premium locker rooms with private showers, towel service, and complimentary luxury grooming products."
  },
  {
    question: "Is there a long-term contract requirement?",
    answer: "No. We believe in earning your business every month. All our memberships are month-to-month with no cancellation fees (30-day notice required)."
  }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <SectionWrapper id="faq" bgVariant="main">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="gsap-reveal text-4xl md:text-5xl font-header font-bold uppercase tracking-wide mb-6">
            Frequently Asked <span className="text-brand-red">Questions</span>
          </h2>
          <p className="gsap-reveal text-gray-400 text-lg leading-relaxed">
            Everything you need to know before joining.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="gsap-reveal border border-gray-800 rounded-xl overflow-hidden bg-bg-surface transition-all duration-300"
            >
              <button
                className="w-full px-6 py-6 flex items-center justify-between text-left focus:outline-none group"
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              >
                <span className={`font-header font-bold text-lg uppercase tracking-wide transition-colors ${openIndex === idx ? 'text-brand-red' : 'text-white group-hover:text-gray-300'}`}>
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-6 h-6 text-gray-500 transition-transform duration-300 ${openIndex === idx ? 'rotate-180 text-brand-red' : ''}`} 
                />
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === idx ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-400 font-medium leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
