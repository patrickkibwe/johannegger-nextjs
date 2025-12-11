import Link from "next/link";

const sponsors = [
  { name: "Mammut" },
  { name: "Petzl" },
  { name: "La Sportiva" },
  { name: "Black Diamond" },
  { name: "Scarpa" },
];

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/activites-estivales", label: "Activités été" },
  { href: "/activites-hivernales", label: "Activités hiver" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-900">
      {/* Sponsors */}
      <div className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <p className="text-center text-xs text-white/40 uppercase tracking-widest mb-6">
            Partenaires
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {sponsors.map((sponsor) => (
              <span
                key={sponsor.name}
                className="text-white/40 text-sm font-medium"
              >
                {sponsor.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="text-xl font-semibold text-white mb-4 inline-block">
              Johann Egger
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Guide de haute montagne UIAGM basé en Suisse romande.
              Alpinisme, ski de randonnée et aventures depuis plus de 15 ans.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-medium text-white mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>Fribourg, Suisse</li>
              <li>
                <a href="mailto:info@johannegger.ch" className="hover:text-white transition-colors">
                  info@johannegger.ch
                </a>
              </li>
              <li>
                <a href="tel:+41791234567" className="hover:text-white transition-colors">
                  +41 79 123 45 67
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <span className="text-xs text-neutral-500 uppercase tracking-wider">
                Certifié UIAGM
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            <p>© 2025 Johann Egger. Tous droits réservés.</p>
            <div className="flex gap-6">
              <Link href="/mentions-legales" className="hover:text-white transition-colors">
                Mentions légales
              </Link>
              <Link href="/confidentialite" className="hover:text-white transition-colors">
                Confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
