import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Marquee, Numbers } from './Bands';
import { Capabilities } from './Capabilities';
import { Faq } from './Faq';
import { Hero } from './Hero';
import { Intro } from './Intro';
import { Moods } from './Moods';
import { Pricing } from './Pricing';
import { Showreel } from './Showreel';
import { Steps } from './Steps';
import { Toolkit } from './Toolkit';
import { scrollToId } from './ui';

export function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
  useEffect(() => {
    if (!target) return;
    const t = window.setTimeout(() => {
      scrollToId(target);
      // clear the request so a reload or back-navigation does not scroll again
      navigate('.', { replace: true, state: null });
    }, 350);
    return () => window.clearTimeout(t);
  }, [target, navigate]);

  return (
    <main className="site">
      <Hero />
      <Intro />
      <Capabilities />
      <Moods />
      <Steps />
      <Numbers />
      <Showreel />
      <Toolkit />
      <Marquee />
      <Pricing />
      <Faq />
    </main>
  );
}
