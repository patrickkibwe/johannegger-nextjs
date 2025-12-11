import Image from "next/image";
import Link from "next/link";

const activities = [
  {
    title: "Alpinisme",
    description: "Ascensions de sommets mythiques des Alpes. Du Mont Blanc au Cervin.",
    image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800&q=80",
    link: "/activites-estivales",
  },
  {
    title: "Ski de randonnée",
    description: "Explorez les pentes vierges et les paysages enneigés.",
    image: "https://images.unsplash.com/photo-1551524559-8af4e6624178?w=800&q=80",
    link: "/activites-hivernales",
  },
  {
    title: "Cascade de glace",
    description: "Escaladez les cascades gelées avec technique et sécurité.",
    image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&q=80",
    link: "/activites-hivernales",
  },
  {
    title: "Randonnée glaciaire",
    description: "Traversées de glaciers et découverte de la haute montagne.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    link: "/activites-estivales",
  },
];

export default function Activities() {
  return (
    <section className="py-20 md:py-28 bg-neutral-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-xl mb-12">
          <p className="text-neutral-500 text-sm tracking-widest uppercase mb-4">
            Activités
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 mb-4">
            Des aventures pour chaque saison
          </h2>
          <p className="text-neutral-600">
            Découvrez nos activités guidées été comme hiver, adaptées à tous les niveaux.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activities.map((activity, index) => (
            <Link
              key={index}
              href={activity.link}
              className="group block bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={activity.image}
                  alt={activity.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                  {activity.title}
                </h3>
                <p className="text-neutral-600 text-sm mb-4">
                  {activity.description}
                </p>
                <span className="text-sm font-medium text-neutral-900 inline-flex items-center gap-2">
                  En savoir plus
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/tarifs"
            className="inline-flex items-center justify-center px-6 py-3 bg-neutral-900 text-white font-medium rounded hover:bg-neutral-800 transition-colors"
          >
            Voir tous les tarifs
          </Link>
        </div>
      </div>
    </section>
  );
}
