import { Link } from 'react-router-dom';
import { BridgeComparer } from '../components/BridgeComparer';
import { FaqAccordion } from '../components/FaqAccordion';
import { dataset } from '../data/db';

const COMPARE_FAQS = [
  {
    q: 'Why can a shorter bridge have a much longer main span?',
    a: 'Main span depends solely on the clear unsupported gap between the two principal towers. For example, Hardanger Bridge totals just 1,380 m overall yet carries a 1,310 m main span between fjord cliffs, whereas Danyang–Kunshan Grand Bridge stretches 164.8 km end to end using short 80 m repeating piers.',
  },
  {
    q: 'How are the skyline benchmark bars calculated?',
    a: 'Every horizontal chart scales linearly from zero using the exact reference lengths of Burj Khalifa (828 m tall), Eiffel Tower (330 m tall), RMS Titanic (269 m long), and an NFL football field (109.7 m including end zones) so visual proportions remain strictly true to scale.',
  },
  {
    q: 'Can I compare historic stone arches with modern suspension bridges?',
    a: 'Yes. Select any combination across the 100-bridge catalog—from Pont du Gard (c. 60 CE) or Stari Most (1566) alongside modern icons like Millau Viaduct or Golden Gate Bridge—to inspect span, total length, clearance, materials, and pedestrian access side by side.',
  },
];

export function ComparePage() {
  return (
    <div className="container page-flow">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Bridge Index</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Compare</span>
      </nav>

      <header className="group-header">
        <p className="eyebrow">True-Scale Engineering Tool</p>
        <h1>Compare Any Two Bridges</h1>
        <p className="hero-lead">
          Place any two of the {dataset.counts.bridges} bridges in Bridge Index head to head across main span,
          total crossing length, tower height, vertical deck clearance, primary material, opening era,
          and global skyline benchmarks.
        </p>
      </header>

      <BridgeComparer initialA="1915-canakkale-bridge" initialB="akashi-kaikyo-bridge" />

      <section className="editorial-card">
        <h2>Understanding Bridge Record Metrics</h2>
        <p>
          Comparing bridges meaningfully requires separating four independent engineering dimensions.
          <strong> Main span</strong> measures the single longest unsupported stretch between piers or
          towers, dominated by catenary suspension designs fighting wind drag and cable dead weight.
          <strong> Total length</strong> captures every approach trestle, viaduct, and connected
          tunnel segment, rewarding industrialized precast concrete manufacturing across shallow deltas.
        </p>
        <p>
          Vertically, <strong>tower or max structural height</strong> runs from base footing to the
          highest pylon mast—led by France’s 343 m Millau Viaduct and Turkey’s 334 m 1915 Çanakkale
          towers—while <strong>deck clearance</strong> records the air drop directly beneath the
          roadway, peaking at 565 m above the Beipan River canyon on China’s Duge Bridge. Use the
          dropdowns above to test classic rivalries such as Golden Gate vs. Brooklyn Bridge,
          Millau Viaduct vs. Duge Bridge, or Forth Bridge vs. Quebec Bridge.
        </p>
      </section>

      <FaqAccordion items={COMPARE_FAQS} />
    </div>
  );
}
