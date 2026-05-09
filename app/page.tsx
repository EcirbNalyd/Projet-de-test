"use client";

import { useState, useEffect, FormEvent } from "react";

/* ─── Data ─────────────────────────────────────────────── */

const navLinks = [
  { label: "Accueil",  anchor: "accueil"  },
  { label: "Services", anchor: "services" },
  { label: "A propos", anchor: "propos"   },
  { label: "Contact",  anchor: "contact"  },
];

const services = [
  {
    icon: "◈",
    title: "Commerce General",
    desc: "Nous assurons la distribution et la commercialisation d'une large gamme de produits repondant aux besoins des particuliers et des professionnels.",
  },
  {
    icon: "⬡",
    title: "Informatique & High-Tech",
    desc: "Vente en gros et au detail d'appareils informatiques : ordinateurs, peripheriques, accessoires et equipements de bureau de marques reconnues.",
  },
  {
    icon: "◇",
    title: "Import / Export",
    desc: "Partenaire fiable pour vos operations commerciales internationales. Nous facilitons l'acheminement de vos marchandises a travers les frontieres.",
  },
  {
    icon: "△",
    title: "Prestation de Services",
    desc: "Accompagnement sur mesure : conseil commercial, logistique, gestion de commandes et support aux entreprises en pleine croissance.",
  },
];

const stats = [
  { value: "500+", label: "Clients satisfaits"          },
  { value: "12+",  label: "Annees d'experience"         },
  { value: "20+",  label: "Partenaires internationaux"  },
  { value: "98%",  label: "Taux de satisfaction"        },
];

const contactInfos = [
  { icon: "◉", label: "Email",       value: "lechemin013@gmail.com" },
  { icon: "◎", label: "Telephone",   value: "+237 698 985 803"           },
  { icon: "◌", label: "Localisation",value: "Yaounde, Cameroun"          },
];

const footerLinks = [
  { label: "Services", anchor: "services" },
  { label: "A propos", anchor: "propos"   },
  { label: "Contact",  anchor: "contact"  },
];

const values = ["Fiabilite", "Reactivite", "Excellence"];

/* ─── Navbar ─────────────────────────────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "navbar-scrolled" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">

        {/* Logo */}
        <a href="#accueil" className="flex items-center gap-3">
          <div
            className="w-9 h-9 flex items-center justify-center text-[#0a0a0a] font-bold text-sm"
            style={{
              background: "linear-gradient(135deg, #c9a84c, #8a6f35)",
              clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))",
            }}
          >
            S
          </div>
          <span className="text-white font-semibold tracking-widest text-sm uppercase">
            Sigma Business
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.anchor}
              href={`#${item.anchor}`}
              className="text-sm text-[#a0a0a0] hover:text-[#c9a84c] transition-colors duration-200 tracking-wide"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a href="#contact" className="hidden md:inline-flex btn-gold text-xs">
          Nous contacter
        </a>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className={`w-6 h-0.5 bg-[#c9a84c] transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-6 h-0.5 bg-[#c9a84c] transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-[#c9a84c] transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#111] border-t border-[rgba(201,168,76,0.2)] px-6 py-6 flex flex-col gap-4">
          {navLinks.map((item) => (
            <a
              key={item.anchor}
              href={`#${item.anchor}`}
              onClick={() => setOpen(false)}
              className="text-[#a0a0a0] hover:text-[#c9a84c] transition-colors text-sm tracking-wide"
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" className="btn-gold w-fit text-xs mt-2">
            Nous contacter
          </a>
        </div>
      )}
    </header>
  );
}

/* ─── Hero ───────────────────────────────────────────────── */

function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 60%, rgba(201,168,76,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Corner decorations */}
      <div className="absolute top-32 left-10 w-16 h-16 border-t border-l border-[rgba(201,168,76,0.3)]" />
      <div className="absolute top-32 right-10 w-16 h-16 border-t border-r border-[rgba(201,168,76,0.3)]" />
      <div className="absolute bottom-20 left-10 w-16 h-16 border-b border-l border-[rgba(201,168,76,0.3)]" />
      <div className="absolute bottom-20 right-10 w-16 h-16 border-b border-r border-[rgba(201,168,76,0.3)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center">


        {/* Heading */}
        <h1
          className="animate-fade-up delay-100"
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(2.8rem, 7vw, 6rem)",
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            marginBottom: "1.5rem",
          }}
        >
          Votre partenaire{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #e8c96e, #c9a84c, #8a6f35)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            commercial
          </span>{" "}
          de confiance
        </h1>

        <p
          className="animate-fade-up delay-200 max-w-2xl mx-auto text-[#a0a0a0] leading-relaxed mb-10"
          style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)" }}
        >
          Sigma Business vous accompagne dans vos achats, ventes et operations
          internationales. Qualite, fiabilite et reactivite au coeur de chaque
          transaction.
        </p>

        <div className="animate-fade-up delay-300 flex flex-wrap items-center justify-center gap-4">
          <a href="#services" className="btn-gold">
            Decouvrir nos services
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#contact" className="btn-outline">
            Prendre contact
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[#6b6b6b] text-xs tracking-widest uppercase">Defiler</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#c9a84c] to-transparent" />
      </div>
    </section>
  );
}

/* ─── Stats ──────────────────────────────────────────────── */

function Stats() {
  return (
    <section
      className="py-24 border-y relative"
      style={{ borderColor: "rgba(201,168,76,0.15)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 100% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="stat-number">{s.value}</div>
              <div className="text-[#6b6b6b] text-sm mt-1 tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Services ───────────────────────────────────────────── */

function Services() {
  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <span className="text-[#c9a84c] text-xs tracking-widest uppercase font-medium block mb-4">
            — Ce que nous faisons
          </span>
          <h2 className="section-title gold-line">
            Nos domaines
            <br />
            d&apos;activite
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div key={s.title} className="service-card p-8 rounded-sm">
              <div className="text-3xl mb-6 text-[#c9a84c]">{s.icon}</div>
              <h3
                className="text-xl font-semibold mb-3 text-white"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {s.title}
              </h3>
              <p className="text-[#a0a0a0] leading-relaxed text-sm">{s.desc}</p>
              <div className="mt-6 flex items-center gap-2 text-[#c9a84c] text-xs font-medium tracking-wide uppercase cursor-pointer group">
                En savoir plus
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── About ──────────────────────────────────────────────── */

function About() {
  return (
    <section id="propos" className="py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Visual block */}
          <div className="relative">
            <div
              className="w-full aspect-square max-w-md mx-auto relative"
              style={{ background: "var(--dark-3)" }}
            >
              <div
                className="absolute inset-6"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(201,168,76,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.08) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                  border: "1px solid rgba(201,168,76,0.2)",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="font-bold"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "9rem",
                    background: "linear-gradient(135deg, #e8c96e, #c9a84c, #8a6f35)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    opacity: 0.7,
                  }}
                >
                  S
                </div>
              </div>
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#c9a84c]" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#c9a84c]" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#c9a84c]" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#c9a84c]" />
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="text-[#c9a84c] text-xs tracking-widest uppercase font-medium block mb-4">
              — Qui sommes-nous
            </span>
            <h2 className="section-title mb-6">
              Une entreprise au service
              <span
                style={{
                  background: "linear-gradient(135deg, #e8c96e, #c9a84c)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  display: "block",
                }}
              >
                de vos ambitions
              </span>
            </h2>
            <div className="space-y-4 text-[#a0a0a0] leading-relaxed text-sm">
              <p>
                <strong className="text-white font-medium">Sigma Business</strong> est
                une entreprise dynamique specialisee dans le commerce general, la
                distribution d&apos;equipements informatiques et les operations
                d&apos;import/export a l&apos;echelle nationale et internationale.
              </p>
              <p>
                Nous nous engageons a offrir des produits de qualite et des services
                adaptes aux besoins de chaque client — qu&apos;il s&apos;agisse de
                particuliers, de PME ou de grandes entreprises.
              </p>
              <p>
                Notre approche repose sur trois piliers fondamentaux :{" "}
                <strong className="text-[#c9a84c]">fiabilite</strong>,{" "}
                <strong className="text-[#c9a84c]">reactivite</strong> et{" "}
                <strong className="text-[#c9a84c]">excellence du service</strong>.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {values.map((v) => (
                <div
                  key={v}
                  className="text-center py-3 border border-[rgba(201,168,76,0.25)] text-[#c9a84c] text-xs tracking-wide uppercase"
                >
                  {v}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Contact ────────────────────────────────────────────── */

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section
      id="contact"
      className="py-32 border-t"
      style={{ borderColor: "rgba(201,168,76,0.15)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16">

          {/* Left info */}
          <div>
            <span className="text-[#c9a84c] text-xs tracking-widest uppercase font-medium block mb-4">
              — Nous ecrire
            </span>
            <h2 className="section-title mb-6">
              Demarrons une{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #e8c96e, #c9a84c)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                conversation
              </span>
            </h2>
            <p className="text-[#a0a0a0] text-sm leading-relaxed mb-10 max-w-sm">
              Une question, un devis, une opportunite de partenariat ? Nous sommes
              disponibles et ravis d&apos;echanger avec vous.
            </p>

            <div className="space-y-5">
              {contactInfos.map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <span className="text-[#c9a84c] mt-0.5">{c.icon}</span>
                  <div>
                    <div className="text-xs text-[#6b6b6b] tracking-wide uppercase mb-0.5">
                      {c.label}
                    </div>
                    <div className="text-sm text-[#e0e0e0]">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div>
            {sent ? (
              <div
                className="h-full flex flex-col items-center justify-center text-center p-12 border"
                style={{ borderColor: "rgba(201,168,76,0.3)" }}
              >
                <div className="text-4xl text-[#c9a84c] mb-4">✓</div>
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Message envoye !
                </h3>
                <p className="text-[#a0a0a0] text-sm">
                  Nous vous repondrons dans les plus brefs delais.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs text-[#6b6b6b] tracking-widest uppercase mb-2"
                  >
                    Nom complet
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Jean Dupont"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#1a1a1a] border border-[rgba(201,168,76,0.2)] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#c9a84c] transition-colors placeholder:text-[#3a3a3a]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs text-[#6b6b6b] tracking-widest uppercase mb-2"
                  >
                    Adresse email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="jean@exemple.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#1a1a1a] border border-[rgba(201,168,76,0.2)] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#c9a84c] transition-colors placeholder:text-[#3a3a3a]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs text-[#6b6b6b] tracking-widest uppercase mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Decrivez votre besoin..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-[#1a1a1a] border border-[rgba(201,168,76,0.2)] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#c9a84c] transition-colors placeholder:text-[#3a3a3a] resize-none"
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  className="btn-gold w-full justify-center"
                >
                  Envoyer le message
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────── */

function Footer() {
  return (
    <footer
      className="py-10 border-t"
      style={{ borderColor: "rgba(201,168,76,0.1)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 flex items-center justify-center text-[#0a0a0a] font-bold text-xs"
            style={{
              background: "linear-gradient(135deg, #c9a84c, #8a6f35)",
              clipPath: "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
            }}
          >
            S
          </div>
          <span className="text-[#6b6b6b] text-xs tracking-widest uppercase">
            Sigma Business
          </span>
        </div>

        <p className="text-[#3a3a3a] text-xs">
          &copy; {new Date().getFullYear()} Sigma Business. Tous droits reserves.
        </p>

        <div className="flex gap-6">
          {footerLinks.map((l) => (
            <a
              key={l.anchor}
              href={`#${l.anchor}`}
              className="text-[#6b6b6b] hover:text-[#c9a84c] text-xs tracking-wide transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ─── Page ───────────────────────────────────────────────── */

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <About />
      <Contact />
      <Footer />
    </>
  );
}