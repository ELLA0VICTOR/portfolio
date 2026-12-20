import { About } from './components/About';
import { BuildsIndex } from './components/BuildsIndex';
import { Contact } from './components/Contact';
import { Hero } from './components/hero/Hero';
import { Work } from './components/work/Work';
import { useScrollReveal } from './hooks/useScrollReveal';

export function App() {
  useScrollReveal();
  return (
    <>
      <Hero />
      <main>
        <About />
        <Work />
        <BuildsIndex />
      </main>
      <Contact />
    </>
  );
}
