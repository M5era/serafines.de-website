import LegalPage from "@/components/LegalPage";

export default function NotFound() {
  return (
    <LegalPage title="Seite nicht gefunden">
      <p>Diese Seite gibt es nicht.</p>
      <p>
        <a href="/" className="text-[#B45A14] underline">Zur Startseite</a>
      </p>
    </LegalPage>
  );
}
