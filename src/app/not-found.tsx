import LegalPage from "@/components/LegalPage";

export default function NotFound() {
  return (
    <LegalPage title="Seite nicht gefunden">
      <p>Diese Seite gibt es nicht.</p>
      <p>
        <a href="/" className="text-[#941711] underline">Zur Startseite</a>
      </p>
    </LegalPage>
  );
}
