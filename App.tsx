
import React from 'react';
import Hero from './components/Hero';
import Objectives from './components/Objectives';
import Positioning from './components/Positioning';
import ContentPillars from './components/ContentPillars';
import ContentIdeasSection from './components/ContentIdeasSection';
import VideoStructure from './components/VideoStructure';
import ImplementationPlan from './components/ImplementationPlan';
import ValuesConclusion from './components/ValuesConclusion';
import Footer from './components/Footer';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main>
        <section id="hero">
          <Hero />
        </section>
        
        <section id="objectives" className="py-20 bg-white">
          <Objectives />
        </section>

        <section id="positioning" className="py-20 bg-gray-50">
          <Positioning />
        </section>

        <section id="pillars" className="py-20 bg-white">
          <ContentPillars />
        </section>

        <section id="ideas" className="py-20 bg-red-50">
          <ContentIdeasSection />
        </section>

        <section id="structure" className="py-20 bg-white">
          <VideoStructure />
        </section>

        <section id="schedule" className="py-20 bg-gray-900 text-white">
          <ImplementationPlan />
        </section>

        <section id="values" className="py-20 bg-white">
          <ValuesConclusion />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
