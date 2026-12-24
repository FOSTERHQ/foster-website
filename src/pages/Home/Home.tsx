import { Collaboration } from '../../sections/Collaboration/Collaboration';
import { Communication } from '../../sections/Communication/Communication';
import { CTA } from '../../sections/CTA/CTA';
import { Hero } from '../../sections/Hero/Hero';
import { Meetings } from '../../sections/Meetings/Meetings';
import { ProductEcosystem } from '../../sections/ProductEcosystem/ProductEcosystem';
import { Productivity } from '../../sections/Productivity/Productivity';
import { Security } from '../../sections/Security/Security';
import './Home.css';

export function Home() {
  return (
    <div className="home-page">
      <Hero />
      <ProductEcosystem />
      <Communication />
      <Collaboration />
      <Meetings />
      <Productivity />
      <Security />
      <CTA />
    </div>
  );
}
