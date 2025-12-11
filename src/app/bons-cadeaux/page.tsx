import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bons Cadeaux | Johann Egger",
  description: "Offrez une aventure en montagne avec nos bons cadeaux. Alpinisme, ski de randonnée et expériences uniques dans les Alpes suisses.",
};

const giftCards = [
  {
    title: "Découverte",
    price: "CHF 350",
    description: "Parfait pour une première expérience en montagne",
    includes: [
      "Demi-journée d'activité",
      "Encadrement personnalisé",
      "Matériel fourni",
      "Photos souvenir",
    ],
    popular: false,
  },
  {
    title: "Aventure",
    price: "CHF 650",
    description: "Une journée complète pour vivre l'aventure",
    includes: [
      "Journée complète d'activité",
      "Choix de l'activité",
      "Encadrement personnalisé",
      "Matériel fourni",
      "Photos et vidéos",
      "Collation offerte",
    ],
    popular: true,
  },
  {
    title: "Expédition",
    price: "CHF 1'200",
    description: "L'expérience ultime sur plusieurs jours",
    includes: [
      "2 jours d'activité",
      "Hébergement en refuge",
      "Encadrement personnalisé",
      "Tout le matériel",
      "Reportage photo complet",
      "Repas inclus",
    ],
    popular: false,
  },
];

export default function BonsCadeaux() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F1E2E]/70 to-[#0F1E2E]/90" />
        <div className="relative z-10 text-center px-6 pt-20">
          <span className="inline-block font-[family-name:var(--font-montserrat)] text-xs font-bold text-[#C45C26] uppercase tracking-[4px] mb-4">
            Idée cadeau
          </span>
          <h1 className="font-[family-name:var(--font-montserrat)] text-4xl md:text-6xl font-bold text-white mb-6">
            Bons <span className="text-[#C45C26]">Cadeaux</span>
          </h1>
          <p className="font-[family-name:var(--font-source-sans)] text-lg text-white/85 max-w-2xl mx-auto">
            Offrez une expérience unique en montagne. Le cadeau parfait pour les amoureux de la nature et de l&apos;aventure.
          </p>
        </div>
      </section>

      {/* Gift Cards */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {giftCards.map((card, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
                  card.popular ? "ring-2 ring-[#C45C26]" : ""
                }`}
              >
                {card.popular && (
                  <div className="absolute top-0 right-0 bg-[#C45C26] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-bl-lg">
                    Populaire
                  </div>
                )}

                <div className="p-8">
                  <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-[#1E3A5F] mb-2">
                    {card.title}
                  </h3>
                  <p className="font-[family-name:var(--font-source-sans)] text-[#4A5568] mb-6">
                    {card.description}
                  </p>

                  <div className="mb-8">
                    <span className="font-[family-name:var(--font-montserrat)] text-4xl font-bold text-[#C45C26]">
                      {card.price}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {card.includes.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-[#4A5568]">
                        <svg className="w-5 h-5 text-[#C45C26] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="font-[family-name:var(--font-source-sans)]">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`block text-center font-[family-name:var(--font-montserrat)] text-sm font-semibold uppercase tracking-wider px-6 py-4 rounded-lg transition-all duration-300 ${
                      card.popular
                        ? "bg-[#C45C26] text-white hover:bg-[#9C4221]"
                        : "bg-[#F7FAFC] text-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-white"
                    }`}
                  >
                    Commander
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-[#F7FAFC]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#1E3A5F] mb-12 text-center">
            Comment ça marche ?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Choisissez",
                description: "Sélectionnez le bon cadeau qui correspond à vos envies",
              },
              {
                step: "2",
                title: "Recevez",
                description: "Recevez votre bon cadeau personnalisé par email ou courrier",
              },
              {
                step: "3",
                title: "Profitez",
                description: "Le bénéficiaire réserve sa sortie quand il le souhaite",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#C45C26] rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-white">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#1E3A5F] mb-3">
                  {item.title}
                </h3>
                <p className="font-[family-name:var(--font-source-sans)] text-[#4A5568]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-[#1E3A5F] rounded-2xl p-8 md:p-12 text-center">
            <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-white mb-4">
              Validité & Conditions
            </h3>
            <p className="font-[family-name:var(--font-source-sans)] text-lg text-white/80 mb-6">
              Les bons cadeaux sont valables <strong className="text-[#C45C26]">18 mois</strong> à partir de la date d&apos;achat.
              Ils sont personnalisables et peuvent être utilisés pour toutes les activités proposées.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white uppercase tracking-wider px-8 py-4 bg-[#C45C26] rounded-lg hover:bg-[#9C4221] transition-all duration-300"
            >
              Commander un bon cadeau
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
