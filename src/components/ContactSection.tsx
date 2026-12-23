import React from "react";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="kontakt" className="bg-white border-t border-stone-100">
      {/* Orange banner */}
      <div className="w-full bg-[#ED9235] py-8 md:py-10 flex items-center">
        <div className="max-w-5xl mx-auto w-full px-6">
          <div className="text-white text-lg md:text-xl font-bold tracking-widest uppercase mb-2">
            04
          </div>
          <h2 className="text-2xl font-bold text-white leading-tight">Ihr Kontakt<br/>zu uns</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24">
          
          {/* Address Info */}
          <div className="flex flex-col gap-10">
            <h3 className="text-xl font-bold text-stone-800 mb-2">Serafines Consult</h3>
            
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-[#ED9235] mt-1 flex-shrink-0" />
              <div className="leading-relaxed">
                <p className="text-stone-800 font-medium pb-1">Büro Grünwald</p>
                <p className="text-stone-600">Pommernstraße 8</p>
                <p className="text-stone-600">82031 Grünwald</p>
                <p className="text-stone-600">Germany</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-[#ED9235] flex-shrink-0" />
              <a href="tel:+491739647757" className="text-stone-800 font-medium">+49 (0) 173 964 7757</a>
            </div>
            
            <div className="flex items-center gap-4">
              <Mail className="w-5 h-5 text-[#ED9235] flex-shrink-0" />
              <a href="mailto:info@serafines.de" className="text-stone-800 font-medium">info@serafines.de</a>
            </div>
          </div>

          {/* Call to action */}
          <div className="flex flex-col justify-center items-start bg-stone-50 p-10 md:p-12 rounded border border-stone-100">
            <h3 className="text-lg font-bold text-stone-800 mb-3">Schreiben Sie uns</h3>
            <p className="text-stone-600 text-sm leading-relaxed mb-6">
              Wenn Sie Fragen zu unseren Immobilienangeboten haben oder eine persönliche Beratung wünschen, kontaktieren Sie uns gerne direkt per E-Mail oder rufen Sie uns an.
            </p>
            <a
              href="mailto:info@serafines.de"
              className="px-8 py-3 bg-[#941711] text-white text-sm font-semibold hover:bg-[#7A100C] active:scale-[0.98] transition-all duration-200 flex items-center gap-2 shadow-sm w-fit"
            >
              E-Mail verfassen <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
