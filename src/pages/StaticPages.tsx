import { Link } from 'react-router-dom';
import { FaqAccordion } from '../components/FaqAccordion';
import { dataset } from '../data/db';

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL ?? 'maciej.ciupa@dinoindex.fun';

const ABOUT_FAQS = [
  {
    q: 'Why does Bridge Index include non-suspension bridges like Roman aqueducts?',
    a: 'Modern suspension spans push tensile steel limits, yet ancient stone aqueducts and medieval arches prove how compression geometry survives millennia without steel. Cataloging all seven structural families side by side lets readers appreciate the full 2,000-year arc of bridge engineering.',
  },
  {
    q: 'Will Bridge Index expand beyond 100 bridges in the future?',
    a: 'Yes. The normalized CSV-to-SQLite schema lets additional crossings, countries, and cross-index relationships be appended cleanly without altering any existing URL slugs or ranking formulas.',
  },
];

const CONTACT_FAQS = [
  {
    q: 'Can I request a bridge correction without using GitHub?',
    a: `Yes. Send an email directly to ${CONTACT_EMAIL} with the bridge name, corrected dimension or status, and a link to a primary engineering, municipal, or heritage source.`,
  },
  {
    q: 'Do you handle bridge tolls, skywalk bookings, or walkway closure alerts?',
    a: 'No. Bridge Index is an independent reference site and does not operate any bridge, sell tickets, or publish live traffic conditions. Always consult local transport or park authorities prior to travel.',
  },
];

export function AboutPage() {
  return (
    <div className="container page-flow">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Bridge Index</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">About</span>
      </nav>
      <article className="legal-card">
        <h1>About Bridge Index</h1>
        <p>
          Bridge Index is an open-data structural engineering atlas cataloging{' '}
          <strong>{dataset.counts.bridges} iconic world bridges</strong> across{' '}
          <strong>{dataset.counts.countries} countries</strong> and{' '}
          <strong>{dataset.counts.regions} global regions</strong>. Part of the{' '}
          <a href="https://mainindex.fun">mainindex.fun</a> reference network, the site exists to
          make major civil engineering spans easy to explore, visualize to true physical scale, and
          compare side by side without clutter, paywalls, or guesswork.
        </p>

        <h2>Dataset Architecture &amp; Normalization</h2>
        <p>
          Rather than hard-coding facts inside individual pages, Bridge Index compiles normalized CSV
          seeds inside <code>db/seed/</code> into a relational SQLite database (<code>db/bridges.sqlite</code>)
          with strict foreign-key and numeric range checks enforced at build time. Every bridge links
          cleanly to its region, country, structural typology ({dataset.counts.types} families),
          primary material ({dataset.counts.materials} categories), construction era ({dataset.counts.eras} periods),
          and curated cross-index companions ({dataset.counts.crosslinks} verified links connecting
          to Landmark Index, Mountain Index, and Waterfall Index).
        </p>

        <h2>Measurement Conventions</h2>
        <p>
          Bridge dimensions vary across historic archives depending on whether abutment wings,
          approach viaducts, or submerged caissons are included. To keep comparisons honest, Bridge
          Index records four distinct quantitative fields in meters alongside Imperial conversions:
          <strong> main span</strong> (longest clear unsupported span between principal piers or
          towers), <strong>total length</strong> (end-to-end crossing including standard approach
          viaducts), <strong>tower or max height</strong> (vertical elevation from lowest visible
          base or footing to the highest apex), and <strong>deck clearance</strong> (maximum vertical
          drop beneath the roadway or walkway above water or terrain).
        </p>

        <h2>Interactive Visualization Tools</h2>
        <p>
          Every bridge profile pairs Natural Earth map projections with a true-scale Skyline &amp;
          Span Comparer benchmarking main spans against the Burj Khalifa (828 m), Eiffel Tower
          (330 m), RMS Titanic (269 m), and an NFL football field (109.7 m), plus an interactive
          Walk-Time &amp; Crossing Calculator translating raw length into human walking minutes,
          cycling times, and step counts.
        </p>

        <h2>Sources &amp; Ongoing Review</h2>
        <p>
          Specifications, opening dates, geographic coordinates, and engineering notes are compiled
          from published structural engineering records, national highway and rail authorities,
          UNESCO World Heritage documentation, and Wikipedia reference summaries. Figures represent
          widely cited published measurements; if you spot an updated renovation figure, deck-raising
          clearance change, or pedestrian-access correction, please let us know on the{' '}
          <Link to="/contact/">Contact page</Link>.
        </p>
      </article>
      <FaqAccordion items={ABOUT_FAQS} />
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="container page-flow">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Bridge Index</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Contact</span>
      </nav>
      <article className="legal-card">
        <h1>Contact Bridge Index</h1>
        <p>
          Bridge Index welcomes data corrections, engineering notes, pedestrian-walkway updates, and
          suggestions for future bridges across all six global regions. Because bridge specifications
          occasionally change following deck widenings, seismic retrofits, or navigational-clearance
          upgrades (such as the 2019 Bayonne Bridge roadway raising or restored historic crossings),
          reader reports help keep every table, Natural Earth map pin, and true-scale chart accurate.
        </p>

        <h2>Direct Channels</h2>
        <ul>
          <li>
            Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </li>
          <li>
            Network Hub:{' '}
            <a href="https://mainindex.fun" target="_blank" rel="noreferrer">
              mainindex.fun &nearr;
            </a>
          </li>
          <li>
            GitHub Issues:{' '}
            <a href="https://github.com/mac9001/bridge-index/issues" target="_blank" rel="noreferrer">
              mac9001/bridge-index &nearr;
            </a>
          </li>
        </ul>

        <h2>Helpful Details for Data Corrections</h2>
        <p>
          When reporting a factual update or nominating a crossing for future expansion, please
          include the bridge name, country, specific metric in question (main span, total length,
          tower height, deck clearance, opening year, coordinates, or walkway status), and a link to
          an official engineering report, transport authority specification, UNESCO dossier, or
          primary historical source. Clear citations allow updates to be validated cleanly inside our
          relational CSV seed files and rebuilt with automated SQLite constraint checks.
        </p>

        <h2>Suggesting Cross-Index Links &amp; Partnerships</h2>
        <p>
          Bridge Index shares cross-references with companion educational sites across the{' '}
          <a href="https://mainindex.fun">mainindex.fun</a> network, including Landmark Index,
          Mountain Index, and Waterfall Index. Educators, researchers, and writers who notice
          notable geographic pairings—such as canyon arches overlooking cataloged waterfalls or
          coastal crossings framing mountain ranges—are encouraged to reach out via email or GitHub
          issues so verified links can be added during routine dataset releases.
        </p>

        <h2>Privacy &amp; Licensing Inquiries</h2>
        <p>
          For privacy or licensing inquiries related to our MIT-licensed codebase and compiled
          reference summaries, please review our <Link to="/privacy/">Privacy Policy</Link> and{' '}
          <Link to="/terms/">Terms of Use</Link> before writing. Note that Bridge Index is maintained
          as an asynchronous reference project and does not manage bridge tolls, closures, guided
          skywalk tickets, or municipal visitor access.
        </p>
      </article>
      <FaqAccordion items={CONTACT_FAQS} />
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div className="container page-flow">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Bridge Index</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Privacy Policy</span>
      </nav>
      <article className="legal-card">
        <h1>Privacy Policy</h1>
        <p><em>Last updated: December 2026.</em></p>
        <p>
          Bridge Index is a static educational reference website operated as part of the{' '}
          <a href="https://mainindex.fun">mainindex.fun</a> network. Visitors do not need to create
          accounts, submit passwords, verify email addresses, or enter personal details to browse
          bridge profiles, Natural Earth atlas maps, Top 10 rankings, side-by-side comparison tables,
          or interactive walk-time calculators.
        </p>

        <h2>Local Browser Processing</h2>
        <p>
          All interactive filters, directory searches, side-by-side bridge comparisons, map zoom
          toggles, and walk-time calculations execute entirely inside your own browser using bundled
          static JSON data. Custom speed slider settings, selected comparison bridges, and search
          text remain temporarily inside client-side memory and are never transmitted to, logged by,
          or stored on any Bridge Index backend server or database.
        </p>

        <h2>Hosting &amp; Infrastructure Telemetry</h2>
        <p>
          Bridge Index is delivered via Cloudflare static assets. Like all standard web hosts,
          Cloudflare processes routine network request metadata—such as IP addresses, requested URLs,
          referrer headers, browser user agents, and cache telemetry—strictly to route traffic,
          defend against automated abuse, and serve pages reliably and securely over HTTPS.
        </p>

        <h2>Optional Analytics &amp; Advertising Services</h2>
        <p>
          On production deployments where third-party analytics or advertising integrations are
          explicitly enabled via build-time environment variables—such as Google Tag Manager,
          Google Analytics 4, or Google AdSense—those providers may set cookies, read local browser
          signals, or measure aggregated page impressions in accordance with Google’s published
          privacy terms and applicable regional consent banners. Users can manage cookie storage,
          block third-party tracking, or clear site storage at any time directly through browser
          privacy settings or official Google ad-personalization controls.
        </p>

        <h2>External Links &amp; Regional Rights</h2>
        <p>
          Bridge profiles include outbound links to OpenStreetMap, Wikipedia, and sibling sites
          including Landmark Index, Mountain Index, and Waterfall Index. Those destinations operate
          under their own privacy policies and terms. Depending on your jurisdiction (such as GDPR
          in Europe or CCPA in California), you may request information about any direct email
          correspondence you have sent to us by writing to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or visiting our{' '}
          <Link to="/contact/">Contact page</Link>.
        </p>
      </article>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="container page-flow">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Bridge Index</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Terms of Use</span>
      </nav>
      <article className="legal-card">
        <h1>Terms of Use</h1>
        <p><em>Last updated: December 2026.</em></p>
        <p>
          By accessing or browsing Bridge Index, you agree that all reference content, interactive
          calculators, Natural Earth map plots, ranking lists, and editorial summaries are provided
          strictly for general educational, geographic, and informational purposes on an &ldquo;as
          is&rdquo; and &ldquo;as available&rdquo; basis without warranties of completeness,
          fitness for a particular purpose, or uninterrupted availability.
        </p>

        <h2>Engineering, Navigation &amp; Travel Disclaimer</h2>
        <p>
          Bridge Index is <strong>not</strong> a structural engineering specification, maritime
          navigation chart, highway routing authority, or real-time safety guide. Real-world bridge
          clearances fluctuate continuously with tidal swings, seasonal river floods, thermal cable
          expansion, deck repaving, and major retrofit projects, while pedestrian walkways may close
          unpredictably for high winds, maintenance, security events, or toll revisions. Never rely
          on figures presented here for vessel transit clearance, heavy-haul load permitting,
          structural design, or travel safety decisions—always confirm live official guidance
          directly from local transport, port, or bridge-operating authorities.
        </p>

        <h2>Software License &amp; Data Attribution</h2>
        <p>
          Original application source code for Bridge Index is released under the MIT License (see
          the repository <code>LICENSE</code> file). Compiled factual dimensions and historical
          notes are drawn from public engineering records, transport authorities, UNESCO listings,
          and open geographic resources, while map outlines derive from Natural Earth public-domain
          cartographic geometry bundled via <code>world-atlas</code>. Cross-index links point to
          companion reference sites in the <a href="https://mainindex.fun">mainindex.fun</a> family
          and third-party resources such as OpenStreetMap and Wikipedia, each governed by its own
          reuse license and terms.
        </p>

        <h2>Acceptable Use &amp; Accuracy Feedback</h2>
        <p>
          You are welcome to link to, quote for educational reference, and explore Bridge Index
          pages normally. Automated scraping that degrades site availability or misrepresents
          compiled reference tables as certified engineering filings is prohibited. If you identify
          an outdated dimension or factual error, we appreciate concise, source-backed reports via
          GitHub or email.
        </p>

        <h2>Updates to These Terms</h2>
        <p>
          We may update these Terms of Use occasionally as new bridges, measurement tools, or
          cross-links are added to Bridge Index. Continued use of the site after posted revisions
          constitutes acceptance of the updated terms. Questions or licensing inquiries may be sent
          through our <Link to="/contact/">Contact page</Link>.
        </p>
      </article>
    </div>
  );
}
