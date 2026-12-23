import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <div className="w-full bg-[#ED9235] py-8">
        <div className="max-w-5xl mx-auto px-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-white hyphens-auto break-words">{title}</h1>
        </div>
      </div>
      <main className="max-w-5xl mx-auto px-6 py-12 text-sm leading-relaxed text-stone-700 space-y-4 break-words">
        {children}
      </main>
      <Footer />
    </div>
  );
}
