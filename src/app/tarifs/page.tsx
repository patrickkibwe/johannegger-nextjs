import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tarifs | Johann Egger",
  description: "Découvrez nos tarifs pour les activités de montagne : alpinisme, ski de randonnée, cascade de glace et plus encore.",
};

const pricing = [
  {
    category: "Courses à la journée",
    items: [
      { name: "Ski de randonnée (1 jour)", price: "CHF 450", persons: "1-4 personnes" },
      { name: "Randonnée glaciaire", price: "CHF 400", persons: "1-6 personnes" },
      { name: "Via Ferrata", price: "CHF 350", persons: "1-4 personnes" },
      { name: "Cascade de glace", price: "CHF 480", persons: "1-2 personnes" },
      { name: "Escalade (journée)", price: "CHF 420", persons: "1-4 personnes" },
    ],
  },
  {
    category: "Courses sur plusieurs jours",
    items: [
      { name: "Ascension Mont Blanc (2 jours)", price: "CHF 1'400", persons: "1-2 personnes" },
      { name: "Haute Route Chamonix-Zermatt (6 jours)", price: "CHF 3'200", persons: "1-4 personnes" },
      { name: "Stage ski de randonnée (3 jours)", price: "CHF 1'200", persons: "2-4 personnes" },
      { name: "Ascension Cervin (2 jours)", price: "CHF 1'800", persons: "1 personne" },
      { name: "Semaine alpinisme", price: "Sur devis", persons: "1-4 personnes" },
    ],
  },
  {
    category: "Formations",
    items: [
      { name: "Initiation sécurité avalanche", price: "CHF 250", persons: "2-6 personnes" },
      { name: "Cours d'alpinisme (2 jours)", price: "CHF 800", persons: "2-4 personnes" },
      { name: "Perfectionnement ski de rando", price: "CHF 380", persons: "2-4 personnes" },
    ],
  },
];

export default function Tarifs() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1E3A5F] to-[#0F1E2E]">
        <div className="relative z-10 text-center px-6 pt-20">
          <span className="inline-block font-[family-name:var(--font-montserrat)] text-xs font-bold text-[#C45C26] uppercase tracking-[4px] mb-4">
            Informations pratiques
          </span>
          <h1 className="font-[family-name:var(--font-montserrat)] text-4xl md:text-6xl font-bold text-white mb-6">
            Tarifs <span className="text-[#C45C26]">& Conditions</span>
          </h1>
          <p className="font-[family-name:var(--font-source-sans)] text-lg text-white/85 max-w-2xl mx-auto">
            Des prestations adaptées à vos envies et votre niveau. Tarifs transparents et conditions claires.
          </p>
        </div>
      </section>

      {/* Pricing Tables */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          {pricing.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-16 last:mb-0">
              <h2 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-[#1E3A5F] mb-8 pb-4 border-b-2 border-[#C45C26]/20">
                {section.category}
              </h2>
              <div className="space-y-4">
                {section.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-[#F7FAFC] rounded-xl hover:bg-[#EDF2F7] transition-colors duration-300"
                  >
                    <div className="mb-4 md:mb-0">
                      <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-semibold text-[#1E3A5F]">
                        {item.name}
                      </h3>
                      <p className="font-[family-name:var(--font-source-sans)] text-sm text-[#4A5568]">
                        {item.persons}
                      </p>
                    </div>
                    <div className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#C45C26]">
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Conditions */}
      <section className="py-20 bg-[#F7FAFC]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#1E3A5F] mb-12 text-center">
            Conditions générales
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#1E3A5F] mb-4 flex items-center gap-3">
                <span className="w-10 h-10 bg-[#C45C26]/10 rounded-full flex items-center justify-center text-[#C45C26]">✓</span>
                Inclus dans le tarif
              </h3>
              <ul className="space-y-3 font-[family-name:var(--font-source-sans)] text-[#4A5568]">
                <li>• Encadrement par un guide UIAGM</li>
                <li>• Matériel technique de sécurité</li>
                <li>• Assurance RC professionnelle</li>
                <li>• Photos de la course</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#1E3A5F] mb-4 flex items-center gap-3">
                <span className="w-10 h-10 bg-[#C45C26]/10 rounded-full flex items-center justify-center text-[#C45C26]">+</span>
                Non inclus
              </h3>
              <ul className="space-y-3 font-[family-name:var(--font-source-sans)] text-[#4A5568]">
                <li>• Frais de remontées mécaniques</li>
                <li>• Hébergement et repas</li>
                <li>• Transport jusqu&apos;au point de départ</li>
                <li>• Assurance personnelle accident</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#1E3A5F] mb-4 flex items-center gap-3">
                <span className="w-10 h-10 bg-[#C45C26]/10 rounded-full flex items-center justify-center text-[#C45C26]">📅</span>
                Réservation
              </h3>
              <ul className="space-y-3 font-[family-name:var(--font-source-sans)] text-[#4A5568]">
                <li>• Acompte de 30% à la réservation</li>
                <li>• Solde à régler avant la course</li>
                <li>• Annulation gratuite 7 jours avant</li>
                <li>• Report gratuit si météo défavorable</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#1E3A5F] mb-4 flex items-center gap-3">
                <span className="w-10 h-10 bg-[#C45C26]/10 rounded-full flex items-center justify-center text-[#C45C26]">👥</span>
                Groupes
              </h3>
              <ul className="space-y-3 font-[family-name:var(--font-source-sans)] text-[#4A5568]">
                <li>• Tarifs dégressifs pour les groupes</li>
                <li>• Sorties entreprise sur demande</li>
                <li>• Programmes sur mesure possibles</li>
                <li>• Devis gratuit sous 48h</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#1E3A5F] to-[#0F1E2E]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl font-bold text-white mb-6">
            Une question sur les tarifs ?
          </h2>
          <p className="font-[family-name:var(--font-source-sans)] text-lg text-white/80 mb-8">
            N&apos;hésitez pas à me contacter pour un devis personnalisé ou toute information complémentaire.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white uppercase tracking-wider px-8 py-4 bg-[#C45C26] rounded-lg hover:bg-[#9C4221] transition-all duration-300"
          >
            Demander un devis
          </Link>
        </div>
      </section>
    </>
  );
}
