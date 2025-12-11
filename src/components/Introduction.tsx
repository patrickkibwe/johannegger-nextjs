import Image from "next/image";
import Link from "next/link";

export default function Introduction() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80"
                alt="Johann Egger - Guide de montagne"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#C45C26]/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-[#1E3A5F]/20 rounded-2xl -z-10" />

            {/* Experience Badge */}
            <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-sm rounded-xl p-5 shadow-xl">
              <div className="font-[family-name:var(--font-montserrat)] text-4xl font-bold text-[#C45C26]">
                15+
              </div>
              <div className="font-[family-name:var(--font-source-sans)] text-sm text-[#4A5568] uppercase tracking-wider">
                Années d&apos;expérience
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="inline-block font-[family-name:var(--font-montserrat)] text-xs font-bold text-[#C45C26] uppercase tracking-[4px] mb-4">
              À propos
            </span>

            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl font-bold text-[#1E3A5F] mb-6">
              Votre guide vers les sommets
            </h2>

            <p className="font-[family-name:var(--font-source-sans)] text-lg text-[#4A5568] leading-relaxed mb-6">
              Passionné par la montagne depuis mon plus jeune âge, je suis
              devenu guide de haute montagne certifié UIAGM après des années
              d&apos;expérience et de formation intensive.
            </p>

            <p className="font-[family-name:var(--font-source-sans)] text-lg text-[#4A5568] leading-relaxed mb-8">
              Basé à Fribourg, en Suisse romande, je vous propose des aventures
              sur mesure, de l&apos;initiation à l&apos;alpinisme jusqu&apos;aux
              ascensions les plus techniques. Ma priorité : votre sécurité et
              votre plaisir.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              {[
                { icon: "🏔️", text: "Certification UIAGM" },
                { icon: "🎿", text: "Ski de randonnée" },
                { icon: "🧗", text: "Alpinisme" },
                { icon: "🏕️", text: "Expéditions" },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-[family-name:var(--font-source-sans)] text-[#2D3748] font-medium">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-sm font-semibold text-[#C45C26] uppercase tracking-wider hover:gap-4 transition-all duration-300"
            >
              En savoir plus
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
