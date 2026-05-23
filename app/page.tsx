import { HeroScene } from "@/components/HeroScene";
import { SiteHeader } from "@/components/SiteHeader";

const products = [
  {
    title: "PET Bottles",
    copy: "Clear, colored, round, square, and client-specific bottle formats for retail and bulk requirements.",
    tone: "aqua",
  },
  {
    title: "PET Jars",
    copy: "Durable wide-mouth jars for food, supplements, cosmetics, powders, and everyday essentials.",
    tone: "amber",
  },
  {
    title: "Custom Packaging",
    copy: "Shape, color, volume, neck finish, and surface finish customization aligned to your product line.",
    tone: "blue",
  },
];

const industries = [
  "Food & beverages",
  "Pharmaceuticals",
  "Cosmetics",
  "Personal care",
  "Household",
  "Industrial packaging",
];

const quality = [
  ["01", "High clarity", "Premium PET finish with clean transparency and strong shelf presence."],
  ["02", "Leak-proof design", "Secure bottle and jar profiles designed for storage, transit, and handling."],
  ["03", "Lightweight strength", "Durable packaging that balances reliable performance with cost efficiency."],
  ["04", "Custom output", "Multiple sizes, colors, shapes, and finishes based on client specifications."],
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="home">
          <HeroScene />
          <div className="heroShade" />
          <div className="heroGrid shell">
            <div className="heroCopy">
              <p className="eyebrow">Plastic manufacturer | PET packaging</p>
              <h1>SJ HOMEWARE</h1>
              <p className="heroLead">
                Brand by SJ Industries. Manufacturer of PET bottles and jars engineered for
                clarity, strength, leak-proof performance, and a consistently refined finish.
              </p>
              <div className="heroActions">
                <a className="button primary" href="#products">
                  Explore Range
                </a>
                <a className="button ghost" href="https://www.instagram.com/sjindustries2026/" target="_blank" rel="noreferrer">
                  DM for Orders
                </a>
              </div>
            </div>

          </div>
        </section>

        <section className="proofStrip" aria-label="Company highlights">
          <div className="shell proofGrid">
            <div>
              <strong>5.0</strong>
              <span>Google rating</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Google reviews</span>
            </div>
            <div>
              <strong>6+</strong>
              <span>Industries served</span>
            </div>
          </div>
        </section>

        <section className="identityBand">
          <div className="shell identityGrid">
            <div>
              <p className="eyebrow">Brand identity</p>
              <h2>Plastic manufacturer under the SJ HOMEWARE brand.</h2>
            </div>
            <div className="identityCards">
              <article>
                <span>Director</span>
                <strong>@shaurya_jha_6700</strong>
              </article>
              <article>
                <span>Managing Director</span>
                <strong>@vaishnavi_bhone.jha</strong>
              </article>
            </div>
          </div>
        </section>

        <section className="instagramSection" id="instagram">
          <div className="shell instagramGrid">
            <div className="instagramCopy">
              <p className="eyebrow">Instagram integration</p>
              <h2>Follow SJ Industries for product updates and orders.</h2>
              <p>
                Connect with the team on Instagram, view product posts, and DM directly for PET
                bottle and jar requirements.
              </p>
              <a
                className="button primary"
                href="https://www.instagram.com/sjindustries2026/"
                target="_blank"
                rel="noreferrer"
              >
                Open Instagram
              </a>
            </div>

            <a
              className="instagramCard"
              href="https://www.instagram.com/sjindustries2026/"
              target="_blank"
              rel="noreferrer"
              aria-label="Open SJ Industries Instagram profile"
            >
              <div className="instagramLogo">
                <img src="/sj-homeware-logo.jpg" alt="" />
              </div>
              <div className="instagramDetails">
                <span>@sjindustries2026</span>
                <strong>DM For Orders !!!!!</strong>
                <small>Manufacturer of PET Bottles & Jars</small>
              </div>
            </a>
          </div>
        </section>

        <section className="introBand">
          <div className="shell introGrid">
            <p>
              SJ Industries is a manufacturer and supplier of premium-quality PET bottles and jars
              under the SJ HOMEWARE brand, serving food & beverages, pharmaceuticals, cosmetics,
              personal care, household, and industrial packaging customers.
            </p>
            <div className="introRail" aria-label="Core product advantages">
              <span>High clarity</span>
              <span>Leak-proof design</span>
              <span>Lightweight strength</span>
              <span>Excellent finish</span>
            </div>
          </div>
        </section>

        <section className="section" id="products">
          <div className="shell">
            <div className="sectionHead">
              <div>
                <p className="eyebrow">Product range</p>
                <h2>Bottles and jars made for demanding packaging lines.</h2>
              </div>
              <p>
                Choose from multiple sizes, shapes, neck finishes, colors, and customization
                options built around your product and filling requirements.
              </p>
            </div>

            <div className="productGrid">
              {products.map((product) => (
                <article className={`productCard ${product.tone}`} key={product.title}>
                  <div className="productBottle" aria-hidden="true">
                    <span />
                  </div>
                  <h3>{product.title}</h3>
                  <p>{product.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="qualitySection" id="quality">
          <div className="shell qualityGrid">
            <div className="qualityCopy">
              <p className="eyebrow">Manufacturing quality</p>
              <h2>Modern machinery, disciplined process, dependable output.</h2>
              <p>
                The manufacturing unit is equipped with modern machinery and stringent quality
                control processes to support consistency across clarity, finish, strength, and seal
                performance.
              </p>
            </div>
            <div className="qualityList">
              {quality.map(([number, title, copy]) => (
                <article key={title}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="industries">
          <div className="shell">
            <div className="sectionHead compact">
              <div>
                <p className="eyebrow">Industries served</p>
                <h2>Packaging support across everyday essentials and specialist markets.</h2>
              </div>
            </div>
            <div className="industryGrid">
              {industries.map((industry) => (
                <article key={industry}>
                  <span>{industry}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contactSection" id="contact">
          <div className="shell contactGrid">
            <div>
              <p className="eyebrow">Start a packaging conversation</p>
              <h2>Tell SJ HOMEWARE what you need bottled, jarred, shaped, or customized.</h2>
              <p>
                Share product size, shape, color, quantity, and application requirements to get the
                right PET packaging recommendation.
              </p>
            </div>
            <aside className="contactCard">
              <h3>SJ HOMEWARE</h3>
              <p className="contactMeta">by SJ Industries</p>
              <a
                className="contactLocation"
                href="https://share.google/K71I7BX7P9IAbR2tp"
                target="_blank"
                rel="noreferrer"
              >
                Gut No 18/4, Gundhale, Boisar, Maharashtra
              </a>
              <p>
                Gut No 18/4, Gundhale, E), Tal &, Chillar Road, opp. Adhikari Petrol Pump,
                Boisar, Gundale Village, Maharashtra 401501, India
              </p>
              <div className="contactActions">
                <a
                  className="button primary"
                  href="https://share.google/K71I7BX7P9IAbR2tp"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Location
                </a>
                <a
                  className="button darkGhost"
                  href="https://www.instagram.com/sjindustries2026/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram DM
                </a>
                <a
                  className="button darkGhost"
                  href="https://share.google/sprfFWEtln5cnv46e"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Reviews
                </a>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <footer className="footer">
        <span>© 2026 SJ HOMEWARE</span>
        <span>Manufacturer of PET bottles and jars</span>
      </footer>
    </>
  );
}
