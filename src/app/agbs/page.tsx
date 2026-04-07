import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "AGBs | Serafines Consult",
};

export default function AgbsPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Orange banner */}
      <div className="w-full bg-[#EE802F] py-10 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-white">Allgemeine Geschäftsbedingungen</h1>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="prose prose-stone max-w-none text-sm leading-relaxed text-stone-700 space-y-4">
          <p className="font-semibold text-stone-900">
            Allgemeine Geschäftsbedingungen der SERAFINES CONSULT für Private Kunden und Gewerbliche Kunden
          </p>

          <p>1. Der Maklervertrag zwischen dem Kunden und uns kommt entweder durch schriftliche Vereinbarung oder durch Inanspruchnahme unserer Maklertätigkeit auf der Grundlage bzw. in Kenntnis der für die erfolgreiche Vermittlungs-/Nachweistätigkeit anfallenden Provisionsforderung zustande. Ergibt sich nicht aus den Umständen oder abweichenden Vereinbarungen etwas anderes, hat der Vertrag eine Laufzeit von sechs Monaten und verlängert sich jeweils automatisch um einen weiteren Monat, wenn nicht eine Vertragspartei mit einer Frist von einem Monat vor Vertragsende gekündigt hat.</p>

          <p>2. Der Kunde ist nicht berechtigt, während der Laufzeit des Maklervertrags mit uns andere Makler mit Vermittlungs-und/oder Nachweistätigkeiten betreffend das Vertragsobjekt zu beauftragen. Bei schuldhaftem Verstoß gegen diese Regelung haftet der Kunde uns für die hierdurch entstehenden Schäden. Direkte Anfragen von Kunden aus dem persönlichen Umfeld des Verkäufers sind dem Makler als Kunden zuzuführen, es sei denn diese Personen wurden bei Abschluss des Maklervertrages ausdrücklich ausgenommen.</p>

          <p>3. Unsere Angebote basieren auf den uns erteilten mündlichen oder schriftlichen Informationen durch den Vertragspartner oder durch andere Auskunftsbefugte. Hierfür wird keinerlei Haftung übernommen. Irrtum und Zwischenverkauf oder Zwischenvermietung bleiben vorbehalten.</p>

          <p>4. Wir sind ohne Einschränkung berechtigt, auch für die andere Partei des Hauptvertrages provisionspflichtig tätig zu werden.</p>

          <p>5. Kommt durch unsere Vermittlungs- oder Nachweistätigkeit zwischen den Parteien des ursprünglich angestrebten Kaufvertrags zwischen den Parteien des Hauptvertrags über das Vertragsobjekt ein Mietvertrag zustande oder umgekehrt, so berührt dies den Provisionsanspruch nicht. Es gilt dann der übliche Maklerlohn i.S.v. § 653 Abs. 2 BGB als geschuldet.</p>

          <p>6. Ist dem Immobilieninteressenten das von uns nachgewiesene Objekt bereits bekannt, hat er uns die Informationsquelle bekannt zu geben und auf unsere Bitte die Vorkenntnis nachzuweisen. Sofern eines unserer Objekte dem Empfänger nach Erhalt unserer Information direkt oder durch Dritte angeboten wird, hat der Empfänger dem Anbieter auf das bestehende Maklerverhältnis hinzuweisen. Unser Anspruch auf Provision bleibt für ihn verpflichtend.</p>

          <p>7. Die Weitergabe von objekt-/vertragsbezogenen Informationen und/oder Objektunterlagen an Dritte ist nur mit unserer ausdrücklichen vorherigen Zustimmung gestattet. Eine unbefugte Weitergabe verpflichtet zu vollem Schadensersatz bis zur Höhe der ortsüblichen Makelgebühr, wenn dadurch der Erfolg unserer Vermittlungs-/Nachweistätigkeit nicht eintritt. Dies gilt auch bei Weitergabe an Familienmitglieder oder im Haushalt lebende Dritte, sofern diese das Geschäft tätigen.</p>

          <p>8. Der Provisionsanspruch ist im Sinne von §652 Abs. 1 BGB mit Abschluss des wirksamen Hauptvertrags fällig.</p>

          <p>9. Für die Bonität der vermittelten Vertragspartei wird durch die SERAFINES CONSULT nicht gehaftet.</p>

          <p>10. Provisionen sind zzgl. gesetzlicher Umsatzsteuer zahlbar und werden beim Abschluss des Hauptvertrags (Kauf- oder Mietvertrag) fällig. Sie betragen, soweit nicht schriftlich anders vereinbart:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>bei Privatkunden: bei Verkäufen 3% vom Verkaufspreis (bezahlbar jeweils von Käufer und Verkäufer, derzeit jeweils 3,48%), bei Vermietungen 2 Monatskaltmlieten (bezahlbar vom Vermieter, zzgl. derzeit 16% MwSt.)</li>
            <li>bei Gewerblichen Objekten/Kunden:
              <ul className="list-disc pl-6 mt-1 space-y-1">
                <li>bei einer Laufzeit von unter 5 Jahren beträgt die Provision 2 Monatsmieter inkl. Nebenkosten</li>
                <li>bei einer Laufzeit von mehr als 5 Jahren oder unbefristet beträgt die Provision 3 Monatsmieten inkl. Nebenkosten, zzgl. MwSt.</li>
                <li>bei Vereinbarung von Verlängerungsoptionsrechten erhöht sich die Provision jeweils um eine weitere Monatsmiete inkl. Nebenkosten zzgl. MwSt.</li>
              </ul>
            </li>
          </ul>
          <p>Die gesetzliche Mehrwertsteuer beträgt: 1.7.2020-31.12.2020: 16 % und ab 1.1.2021 wieder 19%.</p>

          <p>11. Aufhebung, Änderung und Ergänzung dieses Vertrages bedürfen der Schriftform. Sollte eine der vorstehenden Vertragsbedingungen ungültig sein, wird dadurch die Wirksamkeit der übrigen nicht berührt.</p>

          <p>12. Erfüllungsort und Gerichtsstand ist München. Aufsichtsbehörde ist das Landratsamt München, Mariahilfplatz 17, 81541 München.</p>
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
