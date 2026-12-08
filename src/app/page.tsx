import { BrandSprite } from '@/components/essor/brand-sprite';
import { MotionProvider } from '@/components/essor/motion-provider';
import { Nav } from '@/components/sections/nav';
import { Hero } from '@/components/sections/hero';
import { Sources } from '@/components/sections/sources';
import { Results } from '@/components/sections/results';
import { Services } from '@/components/sections/services';
import { System } from '@/components/sections/system';
import { Firms } from '@/components/sections/firms';
import { Promise as PromiseSection } from '@/components/sections/promise';
import { Pricing } from '@/components/sections/pricing';
import { Team } from '@/components/sections/team';
import { Qualify } from '@/components/sections/qualify';
import { Faq } from '@/components/sections/faq';
import { Footer, Dock } from '@/components/sections/footer';

export default function Page() {
  return (
    <>
      <BrandSprite />
      <Nav />
      <main id="top">
        <Hero />
        <Sources />
        <Results />
        <Services />
        <System />
        <Firms />
        <PromiseSection />
        <Pricing />
        <Team />
        <Qualify />
        <Faq />
      </main>
      <Footer />
      <Dock />
      <MotionProvider />
    </>
  );
}
