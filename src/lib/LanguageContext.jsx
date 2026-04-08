import { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    nav: {
      services: 'Services',
      work: 'Projects',
      whyUs: 'Why Us',
      contact: 'Contact',
      cta: 'Start a Project',
    },
    hero: {
      label: 'Web & Digital Studio',
      words: ['WEBSITES', 'BRANDS', 'EXPERIENCES', 'SOLUTIONS'],
      body: 'Stunning websites and digital solutions for businesses ready to stand out. Fast, modern, and built to grow.',
      cta1: 'Start a Project',
      cta2: 'See Our Work',
      scroll: 'Scroll',
    },
    services: {
      label: '01 // Capabilities',
      heading1: 'What we',
      heading2: 'deliver',
      body: 'From eye-catching websites to full digital solutions — everything your business needs to thrive online.',
      items: [
        { title: 'Website Design', desc: 'Beautiful, modern websites tailored to your brand. Designs that make a lasting first impression.' },
        { title: 'E-Commerce', desc: 'Fully functional online stores built to sell. Seamless shopping experiences that drive revenue.' },
        { title: 'SEO & Visibility', desc: 'Get found on Google. We optimize your site so the right people find you at the right time.' },
        { title: 'Mobile-First Dev', desc: 'Every site we build looks flawless on any device. Mobile-first design, always.' },
        { title: 'Custom Web Apps', desc: 'Beyond a standard website — custom web applications built to your exact business needs.' },
        { title: 'Speed & Performance', desc: 'Slow websites lose customers. We optimize for lightning-fast load times and top rankings.' },
      ],
    },
    portfolio: {
      label: '02 // Selected Projects',
      heading1: 'The',
      heading2: 'proof',
      heading3: 'is in the',
      heading4: 'results',
      body: "Real projects, real results. Here's a look at what we've built for businesses like yours.",
      projects: [
        { title: 'Luna Café', category: 'Restaurant & Café Website', tags: ['Web Design', 'Branding', 'SEO'] },
        { title: 'Sharp & Co.', category: 'Barbershop Website', tags: ['Web Design', 'Booking System'] },
        { title: 'Apex Fitness', category: 'Gym & Fitness Studio', tags: ['Web Design', 'E-Commerce', 'Performance'] },
      ],
    },
    whyUs: {
      label: '03 // The Difference',
      heading1: 'Why businesses',
      heading2: 'choose us',
      body: "We don't just build websites — we build digital assets that work hard for your business around the clock.",
      items: [
        { stat: '100%', title: 'Custom Built', desc: 'No templates, no shortcuts. Every project is designed from scratch to match your brand perfectly.' },
        { stat: '< 2w', title: 'Fast Delivery', desc: 'Most websites delivered in under 2 weeks. We move fast without compromising on quality.' },
        { stat: '5★', title: 'Client Satisfaction', desc: "We don't stop until you're happy. Your satisfaction is the only metric that matters." },
        { stat: '24/7', title: 'Ongoing Support', desc: "We're always here after launch. Updates, changes, or questions — just reach out anytime." },
      ],
    },
    contact: {
      label: '04 // Start a Project',
      heading1: "Let's build",
      heading2: 'something great',
      heading3: 'together',
      body: "Tell us about your business and what you need. We'll get back to you within 24 hours with a plan.",
      status: 'Available for new projects',
      labelName: 'Your Name',
      labelEmail: 'Email Address',
      labelDetails: 'Project Details',
      placeholderName: 'Your name',
      placeholderEmail: 'you@company.com',
      placeholderDetails: 'Tell us about your business...',
      submit: 'Send Message',
      success: "Message sent! We'll be in touch within 24 hours.",
    },
    footer: {
      connect: 'Connect',
      contact: 'Contact',
      tagline: 'We build modern websites and digital solutions for businesses that want to grow online.',
      availability: 'Available worldwide',
      copy: 'All rights reserved.',
      crafted: 'Built with precision.',
    },
  },
  de: {
    nav: {
      services: 'Leistungen',
      work: 'Projekte',
      whyUs: 'Warum Wir',
      contact: 'Kontakt',
      cta: 'Projekt Starten',
    },
    hero: {
      label: 'Web & Digital Studio',
      words: ['WEBSITES', 'MARKEN', 'ERLEBNISSE', 'LÖSUNGEN'],
      body: 'Beeindruckende Websites und digitale Lösungen für Unternehmen, die online wachsen wollen. Schnell, modern und zukunftssicher.',
      cta1: 'Projekt Starten',
      cta2: 'Unsere Arbeit',
      scroll: 'Scrollen',
    },
    services: {
      label: '01 // Leistungen',
      heading1: 'Was wir',
      heading2: 'liefern',
      body: 'Von modernen Websites bis zu digitalen Komplettlösungen — alles was Ihr Unternehmen online braucht.',
      items: [
        { title: 'Webdesign', desc: 'Schöne, moderne Websites, die zu Ihrer Marke passen und Besucher in Kunden verwandeln.' },
        { title: 'E-Commerce', desc: 'Funktionale Online-Shops, die verkaufen. Nahtlose Einkaufserlebnisse, die Umsatz bringen.' },
        { title: 'SEO & Sichtbarkeit', desc: 'Werden Sie auf Google gefunden. Wir optimieren Ihre Website für mehr organischen Traffic.' },
        { title: 'Mobile-First', desc: 'Jede Website sieht auf jedem Gerät perfekt aus. Mobile-first ist für uns selbstverständlich.' },
        { title: 'Web-Applikationen', desc: 'Mehr als eine Standard-Website — individuelle Web-Apps für Ihre genauen Anforderungen.' },
        { title: 'Performance', desc: 'Langsame Websites verlieren Kunden. Wir optimieren für blitzschnelle Ladezeiten.' },
      ],
    },
    portfolio: {
      label: '02 // Ausgewählte Projekte',
      heading1: 'Der',
      heading2: 'Beweis',
      heading3: 'liegt in den',
      heading4: 'Ergebnissen',
      body: 'Echte Projekte, echte Ergebnisse. Ein Blick auf das, was wir für Unternehmen wie Ihres gebaut haben.',
      projects: [
        { title: 'Luna Café', category: 'Restaurant & Café Website', tags: ['Webdesign', 'Branding', 'SEO'] },
        { title: 'Sharp & Co.', category: 'Friseursalon Website', tags: ['Webdesign', 'Buchungssystem'] },
        { title: 'Apex Fitness', category: 'Fitnessstudio Website', tags: ['Webdesign', 'E-Commerce', 'Performance'] },
      ],
    },
    whyUs: {
      label: '03 // Der Unterschied',
      heading1: 'Warum Unternehmen',
      heading2: 'uns wählen',
      body: 'Wir bauen keine Templates — wir bauen digitale Assets, die rund um die Uhr für Ihr Unternehmen arbeiten.',
      items: [
        { stat: '100%', title: 'Individuell', desc: 'Keine Templates, keine Abkürzungen. Jedes Projekt wird von Grund auf für Ihre Marke gestaltet.' },
        { stat: '< 2W', title: 'Schnelle Lieferung', desc: 'Die meisten Websites in unter 2 Wochen. Wir arbeiten schnell ohne Qualitätsverlust.' },
        { stat: '5★', title: 'Kundenzufriedenheit', desc: 'Wir hören nicht auf, bis Sie zufrieden sind. Ihre Zufriedenheit ist unser einziger Maßstab.' },
        { stat: '24/7', title: 'Support', desc: 'Wir sind immer für Sie da. Updates, Änderungen oder Fragen — einfach melden.' },
      ],
    },
    contact: {
      label: '04 // Projekt Starten',
      heading1: 'Lass uns',
      heading2: 'gemeinsam etwas',
      heading3: 'Großes bauen',
      body: 'Erzählen Sie uns von Ihrem Unternehmen. Wir melden uns innerhalb von 24 Stunden mit einem Plan.',
      status: 'Offen für neue Projekte',
      labelName: 'Ihr Name',
      labelEmail: 'E-Mail-Adresse',
      labelDetails: 'Projektdetails',
      placeholderName: 'Ihr Name',
      placeholderEmail: 'sie@firma.de',
      placeholderDetails: 'Erzählen Sie uns von Ihrem Unternehmen...',
      submit: 'Nachricht Senden',
      success: 'Nachricht gesendet! Wir melden uns innerhalb von 24 Stunden.',
    },
    footer: {
      connect: 'Verbinden',
      contact: 'Kontakt',
      tagline: 'Wir bauen moderne Websites und digitale Lösungen für Unternehmen, die online wachsen wollen.',
      availability: 'Weltweit verfügbar',
      copy: 'Alle Rechte vorbehalten.',
      crafted: 'Mit Präzision gebaut.',
    },
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
