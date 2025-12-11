import Image from "next/image";
import Link from "next/link";

const activities = [
  {
    title: "Alpinisme",
    description:
      "Ascensions de sommets mythiques des Alpes. Du Mont Blanc au Cervin, vivez des expériences inoubliables.",
    image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800&q=80",
    season: "Été",
    link: "/activites-estivales",
  },
  {
    title: "Ski de randonnée",
    description:
      "Explorez les pentes vierges et les paysages enneigés. Des sorties adaptées à tous les niveaux.",
    image: "https://images.unsplash.com/photo-1551524559-8af4e6624178?w=800&q=80",
    season: "Hiver",
    link: "/activites-hivernales",
  },
  {
    title: "Cascade de glace",
    description:
      "Escaladez les cascades gelées avec technique et sécurité. Une discipline spectaculaire et exigeante.",
    image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&q=80",
    season: "Hiver",
    link: "/activites-hivernales",
  },
  {
    title: "Randonnée glaciaire",
    description:
      "Traversées de glaciers et découverte du monde de la haute montagne en toute sécurité.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    season: "Été",
    link: "/activites-estivales",
  },
];

export default function Activities() {
  return (
    <section className="py-20 md:py-32 bg-[#F7FAFC]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block font-[family-name:var(--font-montserrat)] text-xs font-bold text-[#C45C26] uppercase tracking-[4px] mb-4">
            Activités
          </span>
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl font-bold text-[#1E3A5F] mb-6">
            Des aventures pour chaque saison
          </h2>
          <div className="w-16 h-1 bg-[#C45C26] mx-auto rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activities.map((activity, index) => (
            <Link
              key={index}
              href={activity.link}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={activity.image}
                  alt={activity.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E2E]/90 via-[#0F1E2E]/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                {/* Season Badge */}
                <span
                  className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 ${
                    activity.season === "Été"
                      ? "bg-[#C45C26] text-white"
                      : "bg-white text-[#1E3A5F]"
                  }`}
                >
                  {activity.season}
                </span>

                <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-white mb-3 group-hover:text-[#C45C26] transition-colors duration-300">
                  {activity.title}
                </h3>

                <p className="font-[family-name:var(--font-source-sans)] text-white/80 mb-4">
                  {activity.description}
                </p>

                <span className="inline-flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-sm font-semibold text-[#C45C26] group-hover:gap-4 transition-all duration-300">
                  Découvrir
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
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
