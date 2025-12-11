import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F1E2E]/70 via-[#1E3A5F]/50 to-[#0F1E2E]/80" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <span className="inline-block font-[family-name:var(--font-montserrat)] text-xs font-bold text-[#C45C26] uppercase tracking-[4px] mb-6 animate-fade-in-up">
          Guide de haute montagne UIAGM
        </span>

        <h1 className="font-[family-name:var(--font-montserrat)] text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in-up delay-100">
          L&apos;aventure vous attend
          <br />
          <span className="text-[#C45C26]">au sommet</span>
        </h1>

        <p className="font-[family-name:var(--font-source-sans)] text-lg md:text-xl text-white/85 font-light max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-200">
          Découvrez les Alpes suisses avec un guide professionnel certifié.
          Alpinisme, ski de randonnée et expériences uniques en haute montagne.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
          <Link
            href="/activites-estivales"
            className="inline-flex items-center justify-center gap-2 font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white uppercase tracking-wider px-8 py-4 bg-[#C45C26] rounded-lg hover:bg-[#9C4221] transition-all duration-300 shadow-lg shadow-[#C45C26]/30 hover:shadow-xl hover:shadow-[#C45C26]/40 hover:-translate-y-0.5"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3l14 9-14 9V3z" />
            </svg>
            Découvrir les activités
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white uppercase tracking-wider px-8 py-4 border-2 border-white/50 rounded-lg hover:bg-white hover:text-[#1E3A5F] transition-all duration-300 hover:-translate-y-0.5"
          >
            Me contacter
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
