import React, { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Ticker from './components/Ticker';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import TargetBusinesses from './components/TargetBusinesses';
import Partners from './components/Partners';
import Testimonials from './components/Testimonials';
import RateCalculator from './components/RateCalculator';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Login from './pages/Login';
import './App.css';

const THEME_KEY = 'tamish-theme';
const HOME_TITLE = 'Tamish Logistics — Shipping, Cross-Border, Tech & Growth';

// Lightweight hash routing: "#/login" opens the login page, any other hash stays on the home page.
const getRoute = () => {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash.startsWith('#/login') ? 'login' : 'home';
};

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return window.localStorage.getItem(THEME_KEY) || 'light';
  });
  const [route, setRoute] = useState(getRoute);
  const routeRef = useRef(getRoute());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Storage can be unavailable in private browsing; the theme still applies for this session.
    }
  }, [theme]);

  useEffect(() => {
    const cleanHomeHash = () => {
      // Normalize "/#home" to the clean root URL ("/") so the address bar stays canonical.
      if (window.location.hash === '#home' && window.history.replaceState) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    };

    cleanHomeHash();

    const handleHashChange = () => {
      const next = getRoute();
      if (routeRef.current !== next) {
        routeRef.current = next;
        setRoute(next);
        window.scrollTo({ top: 0, behavior: 'auto' });
        if (next === 'home') cleanHomeHash();
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = route === 'login' ? 'Login — Tamish Logistics' : HOME_TITLE;
  }, [route]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  if (route === 'login') {
    return <Login theme={theme} onToggleTheme={toggleTheme} />;
  }

  return (
    <div className="app-container">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Stats />
        <Ticker />
        <Services />
        <WhyChooseUs />
        <TargetBusinesses />
        <Partners />
        <Testimonials />
        <RateCalculator />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
