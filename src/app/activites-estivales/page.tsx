import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Activités Estivales | Johann Egger",
  description: "Découvrez nos activités d'été : alpinisme, randonnée glaciaire, escalade. Vivez des aventures inoubliables dans les Alpes suisses.",
};

const summerActivities = [
  {
    title: "Alpinisme",
    description: "Ascensions des plus beaux sommets des Alpes. Du Mont Blanc au Cervin, je vous guide vers les sommets mythiques en toute sécurité.",
    image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800&q=80",
    difficulty: "Intermédiaire à Expert",
    duration: "1-3 jours",
    features: ["Encadrement personnalisé", "Matériel technique fourni", "Formation continue"],
  },
  {
    title: "Randonnée glaciaire",
    description: "Traversées de glaciers spectaculaires avec initiation aux techniques de progression sur glace et utilisation du matériel.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    difficulty: "Débutant à Intermédiaire",
    duration: "1 jour",
    features: ["Accessible aux débutants", "Découverte du milieu glaciaire", "Paysages uniques"],
  },
  {
    title: "Via Ferrata",
    description: "Parcours aériens sécurisés offrant des sensations fortes et des points de vue exceptionnels sur les Alpes.",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
    difficulty: "Débutant à Avancé",
    duration: "Demi-journée à 1 jour",
    features: ["Sensations fortes", "Accessible à tous", "Vue panoramique"],
  },
  {
    title: "Escalade",
    description: "Sessions d'escalade en falaise pour tous niveaux. Initiation ou perfectionnement dans un cadre naturel exceptionnel.",
    image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&q=80",
    difficulty: "Tous niveaux",
    duration: "Demi-journée à 1 jour",
    features: ["Cours personnalisés", "Toutes difficultés", "Sites variés"],
  },
];

export default function ActivitesEstivales() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F1E2E]/70 to-[#0F1E2E]/90" />
        <div className="relative z-10 text-center px-6 pt-20">
          <span className="inline-block font-[family-name:var(--font-montserrat)] text-xs font-bold text-[#C45C26] uppercase tracking-[4px] mb-4">
            Saison estivale
          </span>
          <h1 className="font-[family-name:var(--font-montserrat)] text-4xl md:text-6xl font-bold text-white mb-6">
            Activités <span className="text-[#C45C26]">d&apos;été</span>
          </h1>
          <p className="font-[family-name:var(--font-source-sans)] text-lg text-white/85 max-w-2xl mx-auto">
            Découvrez les Alpes suisses sous leur plus beau jour. Alpinisme, randonnée glaciaire et bien plus encore.
          </p>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="space-y-20">
            {summerActivities.map((activity, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={activity.image}
                      alt={activity.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#C45C26]/10 rounded-2xl -z-10" />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#1E3A5F] mb-4">
                    {activity.title}
                  </h2>
                  <p className="font-[family-name:var(--font-source-sans)] text-lg text-[#4A5568] leading-relaxed mb-6">
                    {activity.description}
                  </p>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 mb-6">
                    <span className="inline-flex items-center gap-2 text-sm text-[#4A5568] bg-[#F7FAFC] px-4 py-2 rounded-full">
                      <svg className="w-4 h-4 text-[#C45C26]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      {activity.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-2 text-sm text-[#4A5568] bg-[#F7FAFC] px-4 py-2 rounded-full">
                      <svg className="w-4 h-4 text-[#C45C26]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {activity.duration}
                    </span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {activity.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-[#4A5568]">
                        <svg className="w-5 h-5 text-[#C45C26]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white uppercase tracking-wider px-6 py-3 bg-[#C45C26] rounded-lg hover:bg-[#9C4221] transition-all duration-300"
                  >
                    Réserver
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#1E3A5F] to-[#0F1E2E]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl font-bold text-white mb-6">
            Prêt à vivre l&apos;aventure ?
          </h2>
          <p className="font-[family-name:var(--font-source-sans)] text-lg text-white/80 mb-8">
            Contactez-moi pour discuter de votre projet et planifier votre prochaine sortie en montagne.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white uppercase tracking-wider px-8 py-4 bg-[#C45C26] rounded-lg hover:bg-[#9C4221] transition-all duration-300"
          >
            Me contacter
          </Link>
        </div>
      </section>
    </>
  );
}
