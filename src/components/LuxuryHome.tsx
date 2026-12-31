"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./LuxuryHome.module.css";
import CoachDesk from "./CoachDesk";

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.ukinboundgroundtransport.com/#organisation",
      "name": "UK Inbound Ground Transport",
      "legalName": "Evershine Transport Ltd",
      "url": "https://www.ukinboundgroundtransport.com/",
      "telephone": "+442030264220",
      "email": "info@ukinboundgroundtransport.com",
      "location": {
        "@id": "https://www.ukinboundgroundtransport.com/#feltham-depot"
      },
      "identifier": "13507458"
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://www.ukinboundgroundtransport.com/#feltham-depot",
      "name": "Evershine Transport Limited – Feltham operating depot",
      "parentOrganization": {
        "@id": "https://www.ukinboundgroundtransport.com/#organisation"
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "The Reeves, Snakey Lane",
        "addressLocality": "Feltham",
        "postalCode": "TW13 7NB",
        "addressCountry": "GB"
      },
      "telephone": "+442030264220",
      "email": "info@ukinboundgroundtransport.com"
    },
    {
      "@type": "Service",
      "@id": "https://www.ukinboundgroundtransport.com/#coach-services",
      "name": "Coach transport for DMCs and tour operators",
      "serviceType": "Trade coach transfers and multi-day coach touring",
      "description": "Coach-only services with vehicles under two years old, based in Feltham near London Heathrow and serving UK, Ireland, and European itineraries.",
      "url": "https://www.ukinboundgroundtransport.com/",
      "provider": {
        "@id": "https://www.ukinboundgroundtransport.com/#organisation"
      },
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Destination management companies and tour operators"
      },
      "areaServed": [
        {
          "@type": "Country",
          "name": "United Kingdom"
        },
        {
          "@type": "Country",
          "name": "Ireland"
        },
        {
          "@type": "Place",
          "name": "Europe"
        }
      ]
    }
  ]
};

const quotePath = "/request-a-quote/";
const services = [
  {
    href: "/services/airport-transfers/",
    image: "/heathrow-terminal.png",
    heading: "Airport & city transfers",
    description: "Heathrow arrivals, hotel transfers and onward travel, coordinated around your group’s flight.",
    link: "View airport transfers",
  },
  {
    href: "/services/uk-ireland-touring/",
    image: "/compact-assets/glencoe.webp",
    heading: "UK & Ireland touring",
    description: "Multi-day coach circuits and touring series, with planned stops and realistic driving schedules.",
    link: "Multi-day coach hire for tour operators",
  },
  {
    href: "/services/cruise-transfers/",
    image: "/southamption-cruise.jpg",
    heading: "Cruise & port transfers",
    description: "Southampton and Dover group movements, including terminal pickup and onward connections.",
    link: "View port transfers",
  },
];

export function LuxuryChrome({ children, isHome = false }: { children: ReactNode; isHome?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <div className={isHome ? styles.home : `${styles.home} ${styles.inner}`} onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <a className={styles.skip} href="#main">Skip to content</a>
      <header className={styles.topbar}>
        <div className={`${styles.shell} ${styles["bar-inner"]}`}>
          <a className={styles.brand} href="/" aria-label="UK Inbound Ground Transport home">
            <span className={styles["brand-seal"]} aria-hidden="true">UK</span>
            <span className={styles["brand-name"]}><span>UK Inbound</span><span>Ground Transport</span></span>
          </a>
          <nav
            className={styles.navigation}
            id="navigation"
            aria-label="Main navigation"
            data-open={menuOpen ? "" : undefined}
            onClick={(event) => {
              if ((event.target as Element).closest("a")) setMenuOpen(false);
            }}
          >
            <a href={isHome ? "#services" : "/services/"}>Services</a>
            <a href="/private-cruise-shore-excursions/">Shore excursions</a>
            <a href="/destinations/">Destinations</a>
            <a href={isHome ? "#approach" : "/about/"}>Our approach</a>
            <a href="/operational-guides/">Operational guides</a>
            <a className={styles["mobile-enquiry"]} href={quotePath}>Trade enquiry</a>
          </nav>
          <a className={`${styles.button} ${styles["nav-enquiry"]}`} href={quotePath}>Trade enquiry</a>
          <button
            className={styles["menu-toggle"]}
            ref={menuButton}
            type="button"
            aria-controls="navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Menu
          </button>
        </div>
      </header>
      {children}
      <footer className={styles.foot}>
        <div className={styles.shell}>
          <div>
            <strong>UK Inbound Ground Transport</strong>
            <p>A trading name of Evershine Transport Limited, registered in England and Wales.</p>
            <p>Company registration no. 13507458 · VAT no. 388919914</p>
          </div>
          <a href="mailto:info@ukinboundgroundtransport.com">info@ukinboundgroundtransport.com</a>
          <div className={styles["foot-legal"]}>
            <a href="/markets">International markets</a>
            <a href="/privacy-policy">Privacy</a>
            <a href="/terms-and-conditions">Terms</a>
            <a href="/itinerary-builder">Itinerary builder</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function LuxuryHome() {
  const servicesSection = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = servicesSection.current;
    const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!section || !motionAllowed.matches || !("IntersectionObserver" in window)) return;

    const targets = Array.from(section.querySelectorAll<HTMLElement>("[data-service-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target as HTMLElement;
        target.dataset.serviceReveal = "shown";
        observer.unobserve(target);
      }
    }, { threshold: 0.12 });

    for (const target of targets) {
      if (target.getBoundingClientRect().top < window.innerHeight) continue;
      target.dataset.serviceReveal = "pending";
      observer.observe(target);
    }

    return () => {
      observer.disconnect();
      for (const target of targets) target.dataset.serviceReveal = "";
    };
  }, []);

  return (
    <LuxuryChrome isHome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }} />
      <main id="main">
        <section className={styles.hero} aria-labelledby="headline">
          <figure className={styles["hero-media"]}>
            <img src="/compact-assets/london.jpg" alt="Tower Bridge and the River Thames viewed from above at dusk" loading="eager" />
          </figure>
          <div className={`${styles.shell} ${styles["hero-inner"]}`}>
            <p className={styles.eyebrow}>London Heathrow · Coach-Only B2B Partner</p>
            <h1 id="headline">Refined Coach Transport for DMCs &amp; Tour Operators</h1>
            <p className={styles["hero-intro"]}>Exclusively coach services operated with vehicles under two years old from our Feltham depot near London Heathrow, supporting inbound UK, Ireland, and European touring itineraries for trade partners.</p>
            <div className={styles["hero-actions"]}>
              <a className={`${styles.button} ${styles["primary-action"]}`} href={quotePath}>Request a Trade Quote</a>
              <a className={styles["text-link"]} href="#faq">Fleet &amp; Operating Standards</a>
            </div>
          </div>
        </section>
        <div className={styles.shell}>
          <ul className={styles["hero-facts"]} aria-label="Key operating credentials">
          <li><strong>Exclusively Coaches</strong><span>Dedicated B2B coach operations</span></li>
          <li><strong>Under 2 Years Old</strong><span>Modern fleet standard across all departures</span></li>
          <li><strong>Heathrow Base</strong><span>The Reeves, Snakey Lane, Feltham, TW13 7NB</span></li>
          <li><strong>UK, Ireland &amp; Europe</strong><span>Airport gateways &amp; multi-day touring</span></li>
        </ul>
        </div>
        <div className={styles.coverage}>
          <div className={styles.shell}>
            <span className={styles.eyebrow}>Airport and cruise gateways</span>
            <p><a href="/services/heathrow-group-coach-transfers" className={styles["text-link"]}>Heathrow group coach transfers</a> · Gatwick · Manchester · Edinburgh · Southampton · Dover</p>
          </div>
        </div>
        <section className={`${styles.section} ${styles.shell}`} id="services" aria-labelledby="services-title" ref={servicesSection}>
          <div className={styles["section-head"]} data-service-reveal="">
            <h2 id="services-title">Ground transport services</h2>
            <p>From one airport collection to a series of touring departures, we plan the coach, timings and luggage around your itinerary.</p>
          </div>
          <div className={styles["service-grid"]}>
            {services.map((service) => (
              <a className={styles.service} href={service.href} key={service.href} data-service-reveal="">
                <figure><img src={service.image} alt="" loading="lazy" /></figure>
                <h3>{service.heading}</h3>
                <p>{service.description}</p>
                <span className={styles["text-link"]}>{service.link}</span>
              </a>
            ))}
          </div>
        </section>
        <section className={`${styles.section} ${styles.operator}`} id="approach" aria-labelledby="approach-title">
          <div className={`${styles.shell} ${styles["operator-grid"]}`}>
            <figure>
              <img src="/compact-assets/our-approach-coach.webp" alt="White executive coach outside a limestone hotel" loading="lazy" style={{ objectPosition: "left center" }} />
            </figure>
            <div className={styles["operator-copy"]}>
              <p className={styles.eyebrow}>Our approach</p>
              <h2 id="approach-title">Planning before the wheels turn.</h2>
              <p>We review coach access, luggage capacity and pickup timings against your programme. From the first brief, your team knows what’s included and which details still need confirming.</p>
              <a className={styles["text-link"]} href="/about/">Meet your ground transport partner</a>
            </div>
          </div>
        </section>
        <section id="faq" className={`${styles.section} ${styles.shell} ${styles.faq}`} aria-labelledby="faq-heading">
      <p className={styles.eyebrow}>Trade Information</p>
      <h2 id="faq-heading">Frequently Asked Questions</h2>
      <details>
        <summary>Who does UK Inbound Ground Transport work with?</summary>
        <p>UK Inbound Ground Transport, operated by Evershine Transport Limited, is a B2B ground transport partner working with Destination Management Companies (DMCs) and tour operators on inbound group travel.</p>
      </details>
      <details>
        <summary>What type of vehicles do you operate?</summary>
        <p>We operate exclusively coach services, and every vehicle used for these services is under two years old.</p>
      </details>
      <details>
        <summary>Where is your operating depot located?</summary>
        <p>Our operating depot is at The Reeves, Snakey Lane, Feltham, TW13 7NB, near London Heathrow.</p>
      </details>
      <details>
        <summary>Which destinations do you cover?</summary>
        <p>We operate coach itineraries across the United Kingdom, Ireland, and European destinations, covering both airport transfers and multi-day touring programmes.</p>
      </details>
      <details>
        <summary>How can DMCs and tour operators request a quote?</summary>
        <p>Trade partners can submit itinerary requirements through the <a href={quotePath}>trade enquiry form</a>, email <a href="mailto:info@ukinboundgroundtransport.com">info@ukinboundgroundtransport.com</a>, or call <a href="tel:+442030264220">+44 20 3026 4220</a>.</p>
      </details>
    </section>
        <section className={`${styles.section} ${styles["route-section"]}`} aria-labelledby="trade-title">
          <div className={`${styles.shell} ${styles["route-grid"]}`}>
            <h2 id="trade-title">Let’s plan your next movement.</h2>
            <div>
              <p>Send your dates, group size and itinerary. We’ll review the route and vehicle requirements with you.</p>
              <a className={`${styles.button} ${styles["primary-action"]}`} href={quotePath}>Request a trade quote</a>
            </div>
          </div>
        </section>
      </main>
      <CoachDesk />
      <style>{`
        body:has(.ukigt-home-desk) ukigt-quote-assistant { display: none; }
        @media (prefers-reduced-motion: no-preference) {
          #services [data-service-reveal="pending"] {
            opacity: 0;
            transform: translateY(24px);
          }
          #services [data-service-reveal="shown"] {
            transition: opacity 490ms ease-out, transform 490ms cubic-bezier(.2,.7,.25,1);
            transition-delay: var(--service-reveal-delay, 0ms);
          }
          #services [data-service-reveal]:focus-within {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
        @media (min-width: 621px) {
          #services a[data-service-reveal]:nth-child(1) { --service-reveal-delay: 60ms; }
          #services a[data-service-reveal]:nth-child(2) { --service-reveal-delay: 150ms; }
          #services a[data-service-reveal]:nth-child(3) { --service-reveal-delay: 240ms; }
        }
      `}</style>
    </LuxuryChrome>
  );
}
