import Image from "next/image";

export default function Introduction() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80"
              alt="Johann Egger - Guide de montagne"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-neutral-500 text-sm tracking-widest uppercase mb-4">
              À propos
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 mb-6 leading-tight">
              Votre guide vers les sommets
            </h2>

            <p className="text-neutral-600 leading-relaxed mb-6">
              Passionné par la montagne depuis mon plus jeune âge, je suis devenu
              guide de haute montagne certifié UIAGM après des années d&apos;expérience
              et de formation intensive.
            </p>

            <p className="text-neutral-600 leading-relaxed mb-10">
              Basé à Fribourg, en Suisse romande, je vous propose des aventures
              sur mesure, de l&apos;initiation à l&apos;alpinisme jusqu&apos;aux
              ascensions les plus techniques. Ma priorité : votre sécurité et
              votre plaisir.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-neutral-200">
              <div>
                <div className="text-2xl font-semibold text-neutral-900">15+</div>
                <div className="text-sm text-neutral-500">Années d&apos;expérience</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-neutral-900">500+</div>
                <div className="text-sm text-neutral-500">Courses guidées</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-neutral-900">UIAGM</div>
                <div className="text-sm text-neutral-500">Certifié</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
