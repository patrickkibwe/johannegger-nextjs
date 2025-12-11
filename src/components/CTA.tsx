import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative min-h-[550px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F1E2E]/80 to-[#1E3A5F]/80" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto py-20">
        <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-5xl font-bold text-white mb-5 drop-shadow-lg">
          Prêt pour l&apos;aventure ?
        </h2>

        <p className="font-[family-name:var(--font-source-sans)] text-lg md:text-xl text-white/85 font-light mb-10 leading-relaxed">
          Contactez-moi pour planifier votre prochaine expédition en montagne.
          <br />
          Ensemble, atteignons de nouveaux sommets.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white uppercase tracking-wider px-10 py-5 bg-[#C45C26] rounded-lg hover:bg-[#9C4221] transition-all duration-300 shadow-lg shadow-[#C45C26]/40 hover:shadow-xl hover:-translate-y-0.5"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Réserver une course
          </Link>

          <Link
            href="/bons-cadeaux"
            className="inline-flex items-center justify-center gap-3 font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white uppercase tracking-wider px-10 py-5 border-2 border-white rounded-lg hover:bg-white hover:text-[#1E3A5F] transition-all duration-300 hover:-translate-y-0.5"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
              />
            </svg>
            Offrir un bon cadeau
          </Link>
        </div>
      </div>
    </section>
  );
}
