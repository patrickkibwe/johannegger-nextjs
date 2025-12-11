import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Activités Hivernales | Johann Egger",
  description: "Découvrez nos activités d'hiver : ski de randonnée, cascade de glace, raquettes. Profitez de la montagne enneigée en toute sécurité.",
};

const winterActivities = [
  {
    title: "Ski de randonnée",
    description: "Explorez les pentes vierges des Alpes suisses. Des sorties adaptées à tous les niveaux, de l'initiation aux itinéraires engagés.",
    image: "https://images.unsplash.com/photo-1551524559-8af4e6624178?w=800&q=80",
    difficulty: "Débutant à Expert",
    duration: "1-5 jours",
    features: ["Poudreuse garantie", "Itinéraires secrets", "Sécurité avalanche"],
  },
  {
    title: "Cascade de glace",
    description: "Escaladez les cascades gelées des Alpes. Une discipline spectaculaire qui demande technique et engagement.",
    image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&q=80",
    difficulty: "Intermédiaire à Expert",
    duration: "1 jour",
    features: ["Initiation disponible", "Matériel fourni", "Sites exceptionnels"],
  },
  {
    title: "Raquettes à neige",
    description: "Découvrez la montagne hivernale en raquettes. Randonnées contemplatives dans des paysages enneigés féeriques.",
    image: "https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=800&q=80",
    difficulty: "Tous niveaux",
    duration: "Demi-journée à 1 jour",
    features: ["Accessible à tous", "Faune hivernale", "Moments de partage"],
  },
  {
    title: "Alpinisme hivernal",
    description: "Ascensions hivernales pour alpinistes confirmés. Conditions exigeantes et ambiances uniques sur les sommets enneigés.",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    difficulty: "Expert",
    duration: "2-4 jours",
    features: ["Expérience requise", "Conditions hivernales", "Sommets mythiques"],
  },
];

export default function ActivitesHivernales() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F1E2E]/70 to-[#0F1E2E]/90" />
        <div className="relative z-10 text-center px-6 pt-20">
          <span className="inline-block font-[family-name:var(--font-montserrat)] text-xs font-bold text-[#C45C26] uppercase tracking-[4px] mb-4">
            Saison hivernale
          </span>
          <h1 className="font-[family-name:var(--font-montserrat)] text-4xl md:text-6xl font-bold text-white mb-6">
            Activités <span className="text-[#C45C26]">d&apos;hiver</span>
          </h1>
          <p className="font-[family-name:var(--font-source-sans)] text-lg text-white/85 max-w-2xl mx-auto">
            La montagne en hiver offre des expériences uniques. Ski de randonnée, cascade de glace et raquettes vous attendent.
          </p>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="space-y-20">
            {winterActivities.map((activity, index) => (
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
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#1E3A5F]/10 rounded-2xl -z-10" />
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

      {/* Safety Note */}
      <section className="py-16 bg-[#F7FAFC]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border-l-4 border-[#C45C26]">
            <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-[#1E3A5F] mb-4">
              Sécurité en montagne hivernale
            </h3>
            <p className="font-[family-name:var(--font-source-sans)] text-lg text-[#4A5568] leading-relaxed">
              La montagne en hiver nécessite une préparation particulière. Équipé du matériel de sécurité avalanche (DVA, pelle, sonde),
              je vous accompagne en toute sécurité. Chaque sortie fait l&apos;objet d&apos;une analyse des conditions nivologiques et météorologiques.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#1E3A5F] to-[#0F1E2E]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl font-bold text-white mb-6">
            Prêt pour l&apos;hiver ?
          </h2>
          <p className="font-[family-name:var(--font-source-sans)] text-lg text-white/80 mb-8">
            La saison de ski de randonnée approche. Réservez dès maintenant pour profiter des meilleures conditions.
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
