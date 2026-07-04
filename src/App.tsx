import { useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/sections/Hero';
import { TricksSection } from '@/sections/TricksSection';
import { LegendsSection } from '@/sections/LegendsSection';
import { ExperiencesSection } from '@/sections/ExperiencesSection';
import { ResourcesSection } from '@/sections/ResourcesSection';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <Header activeSection={activeSection} onNavigate={setActiveSection} />
      
      <main>
        <Hero />
        <TricksSection />
        <LegendsSection />
        <ExperiencesSection />
        <ResourcesSection />
      </main>
      
      <Footer />
      
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#1e293b',
            color: '#f1f5f9',
            border: '1px solid #334155'
          }
        }}
      />
    </div>
  );
}

export default App;
