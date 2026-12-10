import React, { useState, useEffect, useLayoutEffect, useCallback } from 'react';
import { flushSync } from 'react-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CodingStats from './components/CodingStats';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import AmbientBackground from './components/AmbientBackground';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('tu_theme');
    if (saved !== null) {
      return saved === 'dark';
    }
    return false;
  });

  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [diceValue, setDiceValue] = useState(5);
  const [isRolling, setIsRolling] = useState(false);
  const closePalette = useCallback(() => setIsPaletteOpen(false), []);

  useLayoutEffect(() => {
    const theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem('tu_theme', theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#151727' : '#f7f7fb');
    }
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    const flipTheme = () => setIsDark((prev) => !prev);

    if (
      !document.startViewTransition ||
      !CSS.supports('selector(:active-view-transition-type(theme-change))') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      flipTheme();
      return;
    }

    document.startViewTransition({
      update: () => flushSync(flipTheme),
      types: ['theme-change'],
    });
  }, []);

  const rollDice = useCallback(() => {
    if (isRolling) return diceValue;
    setIsRolling(true);
    const finalVal = Math.floor(Math.random() * 6) + 1;
    let ticks = 0;
    const interval = setInterval(() => {
      ticks += 1;
      if (ticks >= 6) {
        clearInterval(interval);
        setDiceValue(finalVal);
        setIsRolling(false);
      } else {
        setDiceValue(Math.floor(Math.random() * 6) + 1);
      }
    }, 65);
    return finalVal;
  }, [isRolling, diceValue]);

  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  return (
    <div className="portfolio-app">
      <AmbientBackground />
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
        onOpenPalette={() => setIsPaletteOpen(true)}
        diceValue={diceValue}
        isRolling={isRolling}
        onRollDice={rollDice}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero
          isDark={isDark}
          toggleTheme={toggleTheme}
          onRollDice={rollDice}
          onOpenPalette={() => setIsPaletteOpen(true)}
        />
        <Projects />
        <About />
        <CodingStats />
        <Skills />
        <Contact />
      </main>

      <Footer />

      {isPaletteOpen && (
        <CommandPalette
          onClose={closePalette}
          isDark={isDark}
          toggleTheme={toggleTheme}
          onRollDice={rollDice}
        />
      )}
    </div>
  );
}
