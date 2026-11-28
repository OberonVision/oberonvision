import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Industries from './components/Industries';
import WorkShowcase from './components/WorkShowcase';
import Process from './components/Process';
import Philosophy from './components/Philosophy';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';

export const App = () => {
  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Industries />
        <WorkShowcase />
        <Process />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
      {/* Mobile-First Floating Bottom Navigation & Quick Connect Dock */}
      <MobileBottomNav />
    </ThemeProvider>
  );
};

export default App;
