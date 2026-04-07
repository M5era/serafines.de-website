import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Serafines Consult | Vermarktung von Wohn- und Gewerbeimmobilien",
  description:
    "Serafines Consult – Ihr inhabergeführtes Immobilienbüro in Grünwald. Professionelle Vermarktung von Wohn- und Gewerbeimmobilien durch Dr. Bettina Serafin.",
};

// ─── Data ────────────────────────────────────────────────────────────────────

const services = [
  {
    title: "Objektanalyse und Wertermittlung",
    body: "Wir analysieren Ihre Immobilie hinsichtlich Standort, Zustand, Ausstattung und vieles mehr, um einen realistischen und marktgerechten Angebotspreis zu ermitteln.",
    img: "/service-analyse.jpeg",
    imgLeft: false,
  },
  {
    title: "Verkauf und Vermietung",
    body: "Verkauf und Vermietung von Grundstücken, Reihen-, Doppel-, Einzel- und Mehrfamilienhäusern sowie Gewerbeimmobilien — professionell und diskret.",
    img: "/service-verkauf.jpeg",
    imgLeft: true,
  },
  {
    title: "Rundumservice für Sie als Eigentümer",
    body: null,
    bullets: [
      "Homestaging",
      "Schönheitsreparaturen",
      "Umbauten",
      "Behördengänge",
    ],
    img: "/service-rundum.jpeg",
    imgLeft: false,
  },
  {
    title: "Beratung des Eigentümers",
    body: "Begleitung und Beratung des Eigentümers bei der Interessentenauswahl sowie bei allen rechtlichen und administrativen Fragen rund um den Verkaufsprozess.",
    img: "/service-beratung.jpeg",
    imgLeft: true,
  },
];

const process = [
  {
    title: "Weiterempfehlung",
    body: "Fast alle unsere Aufträge erhalten wir über Weiterempfehlung. Das ist der beste Beweis für die Qualität unserer Arbeit.",
    img: "/how-empfehlung.jpeg",
  },
  {
    title: "Enge Zusammenarbeit",
    body: "Besonders gute und enge Zusammenarbeit mit Eigentümern sowie allen am Prozess beteiligten Parteien.",
    img: "/how-zusammenarbeit.jpeg",
  },
  {
    title: "Exzellentes Netzwerk",
    body: "Beste Kontakte zu Investoren und eine langjährige Kundendatei ermöglichen uns eine schnelle und gezielte Vermarktung.",
    img: "/how-netzwerk.jpeg",
  },
];

const teamLeft = [
  "Inhabergeführtes Unternehmen",
  "Langjährige Erfahrung",
  "Hohe Qualifikation (BWL Studium/Promotion)",
];

const teamRight = [
  "Sensibilität & Diskretion",
  "Persönliche Betreuung",
  "Fundiertes Markt-Know-how",
];

// ─── Section Banner ───────────────────────────────────────────────────────────

function SectionBanner({
  num,
  title,
  subtitle,
}: {
  num: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="w-full bg-[#EE802F] py-14 md:py-20 px-6 min-h-[135px] flex items-center">
      <div className="max-w-5xl mx-auto w-full">
        <div className="text-white/80 text-lg md:text-xl font-bold tracking-widest uppercase mb-2">
          {num}
        </div>
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        {subtitle && (
          <p className="text-white/80 mt-1 text-sm font-medium">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* HERO */}
      <section className="relative h-[55vh] min-h-[380px] overflow-hidden flex items-end">
        <Image
          src="/hero-house.jpeg"
          alt="Modernes Wohnhaus"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 pb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-2xl">
            Vermarktung von Wohn- und{" "}
            <span className="text-[#EE802F]">Gewerbeimmobilien</span>
          </h1>
        </div>
      </section>

      {/* ─── 01 LEISTUNGEN ─── */}
      <section id="leistungen">
        <SectionBanner
          num="01"
          title="Unsere Leistungen"
          subtitle="Qualifizierte Unterstützung"
        />
        <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col gap-10">
          {services.map((s, i) => (
            <div
              key={i}
              className={`flex flex-col md:flex-row gap-6 lg:gap-10 items-center ${s.imgLeft ? "md:flex-row-reverse" : ""}`}
            >
              {/* Image */}
              <div className="md:w-5/12 flex-shrink-0 w-full">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded shadow-sm">
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
              </div>
              {/* Text */}
              <div className="md:w-3/5">
                <h3 className="text-xl font-bold text-stone-900 mb-3 border-b border-stone-200 pb-3">
                  {s.title}
                </h3>
                {s.body && (
                  <p className="text-stone-600 leading-relaxed">{s.body}</p>
                )}
                {s.bullets && (
                  <ul className="mt-2 space-y-2">
                    {s.bullets.map((b, j) => (
                      <li key={j} className="flex items-center gap-2 text-stone-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EE802F] flex-shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 02 ARBEITSWEISE ─── */}
      <section id="arbeitsweise">
        <SectionBanner
          num="02"
          title="Wie arbeiten wir?"
          subtitle="Schritt für Schritt"
        />
        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="grid md:grid-cols-3 gap-6">
            {process.map((p, i) => (
              <div key={i} className="flex flex-col gap-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded shadow-sm">
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-stone-900 mb-1">{p.title}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 03 TEAM ─── */}
      <section id="team">
        <SectionBanner
          num="03"
          title="Unser Team"
          subtitle="Inhabergeführtes Unternehmen"
        />
        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="grid md:grid-cols-2 gap-8">
            <ul className="space-y-3">
              {teamLeft.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-stone-700">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#EE802F] flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <ul className="space-y-4">
              {teamRight.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-stone-700">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#EE802F] flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── KONTAKT ─── */}
      <ContactSection />

      {/* ─── FOOTER ─── */}
      <footer className="bg-black text-white pt-12 pb-6">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between gap-10 mb-10">
            <div>
              <h4 className="text-[#7BC61E] font-bold mb-4 text-sm uppercase tracking-wide">
                Kontakt zu uns
              </h4>
              <div className="text-stone-300 text-sm leading-loose">
                <p className="font-semibold text-white">Serafines Consult</p>
                <p>Dr. Bettina Serafin, Geschäftsführerin</p>
                <p>Pommernstr. 8, 82031 Grünwald, Germany</p>
                <p>
                  E-Mail{" "}
                  <a
                    href="mailto:info@serafines.de"
                    className="hover:text-white transition-colors"
                  >
                    info@serafines.de
                  </a>
                </p>
                <p>Mobil +49 (0)173 9647757</p>
              </div>
            </div>
            <div className="text-stone-400 text-sm self-end">
              Copyright © Alle Rechte vorbehalten.
            </div>
          </div>
          <div className="border-t border-stone-800 pt-6 flex gap-6 text-xs text-stone-500">
            <a href="/impressum" className="hover:text-white transition-colors">Impressum</a>
            <a href="/agbs" className="hover:text-white transition-colors">AGBs</a>
            <a href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
