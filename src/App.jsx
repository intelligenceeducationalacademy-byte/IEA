import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Stats from './sections/Stats';
import Academics from './sections/Academics';
import Results from './sections/Results';
import Events from './sections/Events';
import HomeTuition from './sections/HomeTuition';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="relative font-body text-navy-dark bg-offwhite min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Stats />
        <Academics />
        <Results />
        <Events />
        <HomeTuition />
        <Contact />
      </main>
      <Footer />

      <FloatingWhatsApp />
    </div>
  );
}

export default App;
