import Link from "next/link";
import Image from "next/image";

export default function CTA() {
  return (
    <section className="relative py-20 md:py-28">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80"
          alt="Montagnes"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-neutral-900/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <p className="text-white/60 text-sm tracking-widest uppercase mb-4">
          Prêt pour l&apos;aventure ?
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-6 max-w-2xl mx-auto">
          Planifiez votre prochaine expédition
        </h2>
        <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
          Contactez-moi pour discuter de votre projet. Ensemble, atteignons de nouveaux sommets.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-neutral-900 font-medium rounded hover:bg-neutral-100 transition-colors"
          >
            Réserver une course
          </Link>
          <Link
            href="/bons-cadeaux"
            className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white font-medium rounded hover:bg-white/10 transition-colors"
          >
            Offrir un bon cadeau
          </Link>
        </div>
      </div>
    </section>
  );
}
