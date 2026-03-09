import { Dumbbell, Instagram, Twitter, Facebook, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-bg-main border-t border-gray-900 pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 text-3xl font-header font-bold text-white tracking-widest uppercase mb-6">
              <Dumbbell className="text-brand-red w-8 h-8" />
              Iron<span className="text-brand-red">Pulse</span>
            </a>
            <p className="text-gray-400 mb-8 max-w-sm">
              Helping people build strength, discipline, and a healthier lifestyle through modern training.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-bg-surface p-3 rounded-full text-white hover:bg-brand-red hover:-translate-y-1 transition-all duration-300 group">
                <Instagram className="w-5 h-5 group-hover:scale-110" />
              </a>
              <a href="#" className="bg-bg-surface p-3 rounded-full text-white hover:bg-brand-blue hover:-translate-y-1 transition-all duration-300 group">
                <Twitter className="w-5 h-5 group-hover:scale-110" />
              </a>
              <a href="#" className="bg-bg-surface p-3 rounded-full text-white hover:bg-white hover:text-brand-red hover:-translate-y-1 transition-all duration-300 group">
                <Facebook className="w-5 h-5 group-hover:scale-110" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-header font-bold text-xl uppercase tracking-wider mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Home', 'Programs', 'Trainers', 'Pricing', 'About'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-brand-red font-medium transition-colors flex items-center gap-1 group">
                    <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-header font-bold text-xl uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4 font-medium text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">Level 4, Focus Tower, Indiranagar, Bengaluru - 560038</li>
              <li className="hover:text-brand-blue transition-colors cursor-pointer">+91 (800) 123-4567</li>
              <li className="hover:text-brand-red transition-colors cursor-pointer">join@ironpulse.fitness</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-header font-bold text-xl uppercase tracking-wider mb-6">Stay Updated</h4>
            <p className="text-gray-400 mb-4">Subscribe for workout tips and exclusive offers.</p>
            <form className="relative flex items-center" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full bg-bg-surface border border-gray-800 focus:border-brand-red outline-none px-4 py-3 placeholder:text-gray-600 font-medium"
              />
              <button 
                type="submit" 
                className="absolute right-0 bg-brand-red text-white h-full px-4 font-bold hover:bg-white hover:text-brand-red transition-colors uppercase font-header"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 font-medium text-sm">
          <p>&copy; {new Date().getFullYear()} Iron Pulse Fitness. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
