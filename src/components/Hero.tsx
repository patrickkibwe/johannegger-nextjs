import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80"
          alt="Alpes suisses"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="max-w-2xl">
          <p className="text-white/70 text-sm tracking-widest uppercase mb-4">
            Guide de montagne UIAGM
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6 leading-tight">
            Vivez l&apos;expérience
            <br />
            de la haute montagne
          </h1>
          <p className="text-white/80 text-lg mb-8 max-w-lg">
            Alpinisme, ski de randonnée et aventures guidées dans les Alpes suisses.
            Plus de 15 ans d&apos;expérience à votre service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-neutral-900 font-medium rounded hover:bg-neutral-100 transition-colors"
            >
              Réserver une sortie
            </Link>
            <Link
              href="/activites-estivales"
              className="inline-flex items-center justify-center px-6 py-3 border border-white/50 text-white font-medium rounded hover:bg-white/10 transition-colors"
            >
              Découvrir les activités
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-px h-16 bg-white/30" />
      </div>
    </section>
  );
}
