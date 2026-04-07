import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Datenschutz | Serafines Consult",
};

export default function DatenschutzPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Orange banner */}
      <div className="w-full bg-[#EE802F] py-10 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-white">Datenschutzerklärung</h1>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="prose prose-stone max-w-none text-sm leading-relaxed text-stone-700 space-y-6">
          <p>
            <a href="https://www.serafines.de/datenschutz" className="text-[#EE802F] hover:underline" target="_blank" rel="noreferrer">
              www.serafines.de/datenschutzerklaerung
            </a>
          </p>

          <section>
            <h2 className="text-base font-bold text-stone-900 mb-2">Datenschutz</h2>
            <p>Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.</p>
            <p className="mt-2">Die Nutzung unserer Webseite ist in der Regel ohne Angabe personenbezogener Daten möglich. Soweit auf unseren Seiten personenbezogene Daten (beispielsweise Name, Anschrift oder E-Mail-Adressen) erhoben werden, erfolgt dies, soweit möglich, stets auf freiwilliger Basis. Diese Daten werden ohne Ihre ausdrückliche Zustimmung nicht an Dritte weitergegeben.</p>
            <p className="mt-2">Wir weisen darauf hin, dass die Datenübertragung im Internet (z.B. bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-900 mb-2">Cookies</h2>
            <p>Die Internetseiten verwenden teilweise so genannte Cookies. Cookies richten auf Ihrem Rechner keinen Schaden an und enthalten keine Viren. Cookies dienen dazu, unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen. Cookies sind kleine Textdateien, die auf Ihrem Rechner abgelegt werden und die Ihr Browser speichert.</p>
            <p className="mt-2">Die meisten der von uns verwendeten Cookies sind so genannte „Session-Cookies". Sie werden nach Ende Ihres Besuchs automatisch gelöscht. Andere Cookies bleiben auf Ihrem Endgerät gespeichert, bis Sie diese löschen. Diese Cookies ermöglichen es uns, Ihren Browser beim nächsten Besuch wiederzuerkennen.</p>
            <p className="mt-2">Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert werden und Cookies nur im Einzelfall erlauben, die Annahme von Cookies für bestimmte Fälle oder generell ausschließen sowie das automatische Löschen der Cookies beim Schließen des Browser aktivieren. Bei der Deaktivierung von Cookies kann die Funktionalität dieser Website eingeschränkt sein.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-900 mb-2">Server-Log-Files</h2>
            <p>Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten Server-Log Files, die Ihr Browser automatisch an uns übermittelt. Dies sind:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Browsertyp und Browserversion</li>
              <li>verwendetes Betriebssystem</li>
              <li>Referrer URL</li>
              <li>Hostname des zugreifenden Rechners</li>
              <li>Uhrzeit der Serveranfrage</li>
            </ul>
            <p className="mt-2">Diese Daten sind nicht bestimmten Personen zuordenbar. Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen. Wir behalten uns vor, diese Daten nachträglich zu prüfen, wenn uns konkrete Anhaltspunkte für eine rechtswidrige Nutzung bekannt werden.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-900 mb-2">Kontaktformular</h2>
            <p>Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-900 mb-2">Datenschutzerklärung für die Nutzung von Google Analytics</h2>
            <p>Diese Website nutzt Funktionen des Webanalysedienstes Google Analytics. Anbieter ist die Google Inc., 1600 Amphitheatre Parkway Mountain View, CA 94043, USA.</p>
            <p className="mt-2">Google Analytics verwendet so genannte „Cookies". Das sind Textdateien, die auf Ihrem Computer gespeichert werden und die eine Analyse der Benutzung der Website durch Sie ermöglichen. Die durch den Cookie erzeugten Informationen über Ihre Benutzung dieser Website werden in der Regel an einen Server von Google in den USA übertragen und dort gespeichert.</p>
            <p className="mt-2">Mehr Informationen zum Umgang mit Nutzerdaten bei Google Analytics finden Sie in der Datenschutzerklärung von Google: <a href="https://support.google.com/analytics/answer/6004245?hl=de" className="text-[#EE802F] hover:underline" target="_blank" rel="noreferrer">https://support.google.com/analytics/answer/6004245?hl=de</a></p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-900 mb-2">Widerspruch Werbe-Mails</h2>
            <p>Der Nutzung von im Rahmen der Impressumspflicht veröffentlichten Kontaktdaten zur Übersendung von nicht ausdrücklich angeforderter Werbung und Informationsmaterialien wird hiermit widersprochen. Die Betreiber der Seiten behalten sich ausdrücklich rechtliche Schritte im Falle der unverlangten Zusendung von Werbeinformationen, etwa durch Spam-E-Mails, vor.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-900 mb-2">Auskunft, Löschung, Sperrung</h2>
            <p>Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit unter der im Impressum angegebenen Adresse an uns wenden.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-900 mb-2">Quelle</h2>
            <p>
              <a href="https://www.e-recht24.de" className="text-[#EE802F] hover:underline" target="_blank" rel="noreferrer">https://www.e-recht24.de</a>
            </p>
          </section>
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
