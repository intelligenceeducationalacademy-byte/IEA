import React from 'react';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Stats from '../sections/Stats';
import Academics from '../sections/Academics';
import Results from '../sections/Results';
import Events from '../sections/Events';
import HomeTuition from '../sections/HomeTuition';
import Contact from '../sections/Contact';

const Home = () => {
  return (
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
  );
};

export default Home;
