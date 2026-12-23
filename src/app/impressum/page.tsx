import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Impressum | Serafines Consult",
};

export default function ImpressumPage() {
  return (
    <LegalPage title="Impressum">
      <h2 className="text-base font-bold text-stone-900 pt-4">{"Verantwortlich:"}</h2>
      <p>{"Dr. Bettina Serafin"}</p>
      <h2 className="text-base font-bold text-stone-900 pt-4">{"Kontaktdaten"}</h2>
      <p>{"Serafines Consult"}</p>
      <p>{"Geschäftsführerin:"}</p>
      <p>{"Dr. Bettina Serafin"}</p>
      <p>{"Pommernstraße 8"}</p>
      <p>{"D-82031 Grünwald"}</p>
      <p>{"E-Mail info@serafines.de"}</p>
      <p>{"Mobil +49 (173) 964 7757"}</p>
      <p>{"Internet www.serafines.de"}</p>
      <h2 className="text-base font-bold text-stone-900 pt-4">{"Umsatzsteuer-ID:"}</h2>
      <p>{"DE318858120"}</p>
      <h2 className="text-base font-bold text-stone-900 pt-4">{"Aufsichtsbehörde:"}</h2>
      <p>{"Landratsamt München"}</p>
      <p>{"Mariahilfplatz 17"}</p>
      <p>{"81541 München"}</p>
    </LegalPage>
  );
}
