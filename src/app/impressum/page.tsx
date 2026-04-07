import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Impressum | Serafines Consult",
};

export default function ImpressumPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Orange banner */}
      <div className="w-full bg-[#EE802F] py-10 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-white">Impressum</h1>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="prose prose-stone max-w-none">
          <h2 className="text-lg font-bold text-stone-900 mt-8 mb-2">Verantwortlich:</h2>
          <p className="text-stone-700">Dr. Bettina Serafin</p>

          <h2 className="text-lg font-bold text-stone-900 mt-8 mb-2">Kontaktdaten</h2>
          <p className="text-stone-700">
            Serafines Consult<br />
            Geschäftsführerin:<br />
            Dr. Bettina Serafin<br />
            <br />
            Pommernstraße 8<br />
            D-82031 Grünwald<br />
            E-Mail info@serafines.de<br />
            Mobil +49 (173) 964 7757<br />
            Internet www.serafines.de
          </p>

          <h2 className="text-lg font-bold text-stone-900 mt-8 mb-2">Umsatzsteuer-ID:</h2>
          <p className="text-stone-700">DE318858120</p>

          <h2 className="text-lg font-bold text-stone-900 mt-8 mb-2">Aufsichtsbehörde:</h2>
          <p className="text-stone-700">
            Landratsamt München<br />
            Mariahilfplatz 17<br />
            81541 München
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white pt-12 pb-6 mt-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between gap-10 mb-10">
            <div>
              <h4 className="text-[#7BC61E] font-bold mb-4 text-sm uppercase tracking-wide">Kontakt zu uns</h4>
              <div className="text-stone-300 text-sm leading-loose">
                <p className="font-semibold text-white">Serafines Consult</p>
                <p>Dr. Bettina Serafin, Geschäftsführerin</p>
                <p>Pommernstr. 8, 82031 Grünwald, Germany</p>
                <p>E-Mail <a href="mailto:info@serafines.de" className="hover:text-white transition-colors">info@serafines.de</a></p>
                <p>Mobil +49 (0)173 9647757</p>
              </div>
            </div>
            <div className="text-stone-400 text-sm self-end">Copyright © Alle Rechte vorbehalten.</div>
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
