import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Features from './components/Features';
import Menu from './components/Menu';
import Story from './components/Story';
import Footer from './components/Footer';
import DemoBanner from './components/DemoBanner';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col w-full">
      <DemoBanner />
      <Navigation />
      <main className="flex-grow">
        <Hero />
        <Features />
        <Menu />
        <Story />
      </main>
      <Footer />
    </div>
  );
};

export default App;