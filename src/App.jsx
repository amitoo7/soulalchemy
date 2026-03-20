import { useState } from "react";

const services = [
  {
    title: "Wedding Suites",
    description: "Tactile invitations that set the tone for your lifetime of love.",
    image:
      "https://lh3.googleusercontent.com/aida/ADBb0ujbGR5WdlX6Mew43wIQtnKKo5xGEOQ8PyjcrvEilOjn_3mfZsaJUByN7UjENVNLIDSF4tvns6boggqfHNww0fCMmcob0ZgfspEE-bo0i9FvV3ktpOtLinmUY2-uM3Wf_ZuRTsZvpeMcu1AdE8HhAkA--eHhWGwutwmCWXc4LWL4OhG1g7QPwx0uV-um5C9kmtYMprqUSIdpZvmaKLoTzoJAnFgaCEs-keMxrc24HBCrFQUyomIYEFh6lL5sj_oat4o2spcIYJAD-w",
    alt: "Luxury wedding invitation suite",
    delayClass: "",
  },
  {
    title: "Bespoke Hampers",
    description:
      "Thoughtfully curated collections for corporate and personal gifting.",
    image:
      "https://lh3.googleusercontent.com/aida/ADBb0uhMqktnuFn_O4UiwRnUS4eP1ynI59VQCS6owpHdbCV398WO-5fqEAVa4ZbNdXFgCfE4B-U_Z8iOX7cZleRw69JyOUWj9aa3pG5mrDPNQ4S-sD5bLlakMpDHyGVs92ImffiTxilbxoVddifiPvrfvF2--BTFtvRrCnylC2zclQM-EGd1pi3T0hmRZljPuSzNMKSq_gR57KY2K7Jos63L-XHEoUOn6DtycQ8gP6Og2ChuIKvho_LhyuLwwPAGeHazK5HZimZ3hOMtkQ",
    alt: "Curated artisan gifting hamper",
    delayClass: "reveal-delay",
  },
  {
    title: "Fine Calligraphy",
    description:
      "The timeless beauty of the hand-penned word for celebrations and keepsakes.",
    image:
      "https://lh3.googleusercontent.com/aida/ADBb0ui9yQgsSrIXdseETJJlJa4U1Kx8IaWvpuh4AmHaT-fJvIFNsER-5Yv2dkVKHxK5tlBrCLuAdQqpmNAhbQlhsSqD_01g7ynCTyqyDP0ETTaSiX7WkVdxYZO8NCjxv7z2sK9c3LEaObt_5KgGGEXcvV_V3UarRzKRfWbptJ6eiCyi-J_x0CUgCXP92fET5DoycrSRrixgAotW6ZcCKmhfa0rQdhi6RVgHJNvmbKJKPl3igKS78fzuUzsti3CcthehVJXskWO81XMj0A",
    alt: "Elegant calligraphy and stationery detail",
    delayClass: "reveal-delay-2",
  },
];

const workshops = [
  {
    eyebrow: "Workshop 01",
    title: "Foundations of Calligraphy",
    description:
      "An entry-level session covering tools, ink control, and the basic alphabet forms.",
    date: "Upcoming: Dec 12",
    delayClass: "",
  },
  {
    eyebrow: "Workshop 02",
    title: "The Art of Curated Gifting",
    description:
      "Mastering composition, color theory, and tactile storytelling in gift design.",
    date: "Upcoming: Jan 05",
    delayClass: "reveal-delay",
  },
];

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Workshops", href: "#workshops" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="container nav-shell">
          <a className="brand" href="#top" onClick={handleNavClick}>
            Soul Alchemy by Rachita
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span>
            <span></span>
          </button>
          <nav
            id="site-nav"
            className={`site-nav${menuOpen ? " is-open" : ""}`}
            aria-label="Primary"
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={handleNavClick}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero section">
          <div className="container hero-copy reveal">
            <p className="eyebrow">Artisan Craftsmanship</p>
            <h1>
              Soul Alchemy
              <br />
              <em>by Rachita</em>
            </h1>
            <p className="hero-text">
              Transforming moments into tangible memories through the fine art of
              bespoke design, luxury hampers, and intentional calligraphy.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">
                Explore Services
              </a>
              <a className="button button-secondary" href="#portfolio">
                View Portfolio
              </a>
            </div>
          </div>

          <div className="container hero-media reveal reveal-delay">
            <figure className="hero-image">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuByimM-BkIaRxSRRqfeYwODg5_Of2POGKVo_YtWfKLxQ6ha4cCwHWRW5FY8qG4REHEY4ZtPoxLiVpBfgtRMGh66ztSdi5k1VcN9RhyTMQ8nLbFPNoBgV5YsOKuQKbpOMEKQ7m7JMkIUSKpaPYwk4EopzkxPl9A5h2Q4B8nypOYcbVJCy76Xt0DDJY4_5FSc6t2_iS1ib9KCmfrMGGrflu8IE9rQUD47UjesvkFjRstuDPr8AW_ohMPBZvDx8IEicNHg15hGNV1Uzzk"
                alt="Flat lay of elegant handcrafted celebration details"
              />
            </figure>
            <aside className="hero-note">"The alchemy of heart and hand."</aside>
          </div>
        </section>

        <section className="section section-soft">
          <div className="container about-grid">
            <div className="portrait-wrap reveal">
              <img
                className="portrait"
                src="https://lh3.googleusercontent.com/aida/ADBb0ujPNuxlMbHUooGZEolSkWKlSd_urvCUlI61YPk4QuB_kTD8ZDNmxqfaLB9DChAS4wtVWRNVLg2zv4M_Y7p_NmNE-Gup_C2BjosMSZfWDIySnPtRUnuZYP9WQ0kUU_EIWWLU_WIW7mV5LtlE4Mxd4ZdirnsN7M9kG-oUJTQN0QBY-jGjvXJGKs0DlncAaxsUctHwFHK4sZS6taM0FYojKgjQDCLZOPDzULtaDTPhGj74foUsCX1K_uYVjzocm6aP7UO8ztpqTY45"
                alt="Rachita working on handcrafted paper design"
              />
            </div>
            <div className="about-copy reveal reveal-delay">
              <h2>Our Philosophy</h2>
              <p>
                Soul Alchemy was born from a desire to return to the tactile. In a
                world of digital noise, we believe in the weight of cotton paper,
                the curve of a handwritten letter, and the soul poured into a
                curated gift.
              </p>
              <p>
                Every project is a collaboration of spirit. Rachita works closely
                with each client to distill their essence into designs that are not
                just seen, but felt.
              </p>
              <a className="text-link" href="#contact">
                Read Our Story
              </a>
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <div className="section-heading reveal">
              <h2>Curated Offerings</h2>
              <p>Elevating every touchpoint of your most precious celebrations.</p>
            </div>
            <div className="cards">
              {services.map((service) => (
                <article
                  key={service.title}
                  className={`card reveal ${service.delayClass}`.trim()}
                >
                  <img src={service.image} alt={service.alt} />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contact" className="arrow-link">
                    Discover
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="portfolio" className="section section-portfolio">
          <div className="container">
            <div className="section-heading section-heading-center reveal">
              <h2>The Portfolio</h2>
              <p>A glimpse into recent alchemy.</p>
            </div>
            <div className="portfolio-grid">
              <figure className="portfolio-main reveal">
                <img
                  src="https://lh3.googleusercontent.com/aida/ADBb0ujbGR5WdlX6Mew43wIQtnKKo5xGEOQ8PyjcrvEilOjn_3mfZsaJUByN7UjENVNLIDSF4tvns6boggqfHNww0fCMmcob0ZgfspEE-bo0i9FvV3ktpOtLinmUY2-uM3Wf_ZuRTsZvpeMcu1AdE8HhAkA--eHhWGwutwmCWXc4LWL4OhG1g7QPwx0uV-um5C9kmtYMprqUSIdpZvmaKLoTzoJAnFgaCEs-keMxrc24HBCrFQUyomIYEFh6lL5sj_oat4o2spcIYJAD-w"
                  alt="Featured stationery portfolio work"
                />
              </figure>
              <figure className="portfolio-side reveal reveal-delay">
                <img
                  src="https://lh3.googleusercontent.com/aida/ADBb0ui9yQgsSrIXdseETJJlJa4U1Kx8IaWvpuh4AmHaT-fJvIFNsER-5Yv2dkVKHxK5tlBrCLuAdQqpmNAhbQlhsSqD_01g7ynCTyqyDP0ETTaSiX7WkVdxYZO8NCjxv7z2sK9c3LEaObt_5KgGGEXcvV_V3UarRzKRfWbptJ6eiCyi-J_x0CUgCXP92fET5DoycrSRrixgAotW6ZcCKmhfa0rQdhi6RVgHJNvmbKJKPl3igKS78fzuUzsti3CcthehVJXskWO81XMj0A"
                  alt="Wax seal and ribbon detail"
                />
              </figure>
              <figure className="portfolio-side reveal reveal-delay-2">
                <img
                  src="https://lh3.googleusercontent.com/aida/ADBb0uhMqktnuFn_O4UiwRnUS4eP1ynI59VQCS6owpHdbCV398WO-5fqEAVa4ZbNdXFgCfE4B-U_Z8iOX7cZleRw69JyOUWj9aa3pG5mrDPNQ4S-sD5bLlakMpDHyGVs92ImffiTxilbxoVddifiPvrfvF2--BTFtvRrCnylC2zclQM-EGd1pi3T0hmRZljPuSzNMKSq_gR57KY2K7Jos63L-XHEoUOn6DtycQ8gP6Og2ChuIKvho_LhyuLwwPAGeHazK5HZimZ3hOMtkQ"
                  alt="Floral gifting arrangement"
                />
              </figure>
            </div>
            <div className="portfolio-action reveal">
              <a className="text-link" href="#contact">
                View Full Gallery
              </a>
            </div>
          </div>
        </section>

        <section id="workshops" className="section">
          <div className="container workshops">
            <div className="section-heading section-heading-center reveal">
              <div className="section-mark"></div>
              <h2>Learn the Craft</h2>
              <p>
                Join Rachita in her studio for intimate sessions in modern
                calligraphy and curated gifting. Discover the meditative power of
                slow creation.
              </p>
            </div>
            <div className="workshop-grid">
              {workshops.map((workshop) => (
                <article
                  key={workshop.title}
                  className={`workshop-card reveal ${workshop.delayClass}`.trim()}
                >
                  <p className="eyebrow">{workshop.eyebrow}</p>
                  <h3>{workshop.title}</h3>
                  <p>{workshop.description}</p>
                  <strong>{workshop.date}</strong>
                </article>
              ))}
            </div>
            <div className="workshop-action reveal">
              <a className="button button-tertiary" href="#contact">
                View Workshop Calendar
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="section cta-band">
          <div className="container cta-inner reveal">
            <h2>Begin Your Journey</h2>
            <p>
              Whether it is a grand celebration or a quiet gesture, let us create
              something meaningful together.
            </p>
            <a
              className="button button-primary"
              href="mailto:hello@soulalchemybyrachita.com"
            >
              Get in Touch
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-shell">
          <p className="footer-brand">Soul Alchemy by Rachita</p>
          <div className="footer-links">
            <a
              href="https://www.instagram.com/soulalchemybyrachita/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/rachitaseunoia/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a href="#contact">Contact</a>
          </div>
          <p className="footer-copy">© 2026 Soul Alchemy by Rachita. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
