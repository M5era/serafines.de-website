export default function Footer() {
  return (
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
                <a href="mailto:info@serafines.de" className="hover:text-white transition-colors">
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
  );
}
