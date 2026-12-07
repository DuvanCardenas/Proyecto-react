import React, { useEffect } from 'react';
import './styles/portfolio.css';
import Navbar from './components/Navbar';
import Perfil from './components/Perfil';
import SobreMi from './components/SobreMi';
import Formacion from './components/Formacion';
import Habilidades from './components/Habilidades';
import Contacto from './components/Contacto';
import Footer from './components/Footer';

const App = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="container-fluid p-0">
      <Navbar />
      <main>
        <Perfil />
        <SobreMi />
        <Formacion />
        <Habilidades />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
};

export default App;