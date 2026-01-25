import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Optional: Add page title
    document.title = 'Mahmoud Ahmed Ammar - Frontend Developer | React & JavaScript Specialist';

    // Optional: Add meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.content =
        'Frontend Web Developer specializing in React, JavaScript, and modern web technologies. Building responsive, high-performance web applications.';
    }
  }, []);

  return (
    <div className="min-h-screen bg-dark-950 text-gray-100">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;