// @ts-ignore
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { VisitUs } from './components/VisitUs';
import { Location } from './components/Location';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <VisitUs />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
