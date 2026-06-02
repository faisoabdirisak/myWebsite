import { ThemeProvider } from './contexts/ThemeContext';
import { Toaster } from './components/ui/toaster';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Portfolio from './components/sections/Portfolio';
import Certifications from './components/sections/Certifications';
import Contact from './components/sections/Contact';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
        <NavBar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Portfolio />
          <Experience />
          <Certifications />
          <Contact />
        </main>
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
