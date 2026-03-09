import { Navbar } from './components/Navbar';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { Programs } from './components/sections/Programs';
import { About } from './components/sections/About';
import { Testimonials } from './components/sections/Testimonials';
import { Pricing } from './components/sections/Pricing';
import { Trainers } from './components/sections/Trainers';
import { FAQ } from './components/sections/FAQ';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bg-main text-white font-body selection:bg-brand-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Programs />
        <About />
        <Testimonials />
        <Pricing />
        <Trainers />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
