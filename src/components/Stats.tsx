const stats = [
  {
    value: "15+",
    label: "Années d'expérience",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    value: "500+",
    label: "Sommets gravis",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    value: "1200+",
    label: "Clients accompagnés",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    value: "100%",
    label: "Sécurité",
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
];

export default function Stats() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-[#1E3A5F] to-[#0F1E2E]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              {/* Icon */}
              <div className="w-20 h-20 mx-auto mb-5 bg-[#C45C26]/15 rounded-full flex items-center justify-center text-[#C45C26]">
                {stat.icon}
              </div>

              {/* Value */}
              <div className="font-[family-name:var(--font-montserrat)] text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.value.replace(/[+%]/g, "")}
                <span className="text-[#C45C26]">
                  {stat.value.includes("+") ? "+" : stat.value.includes("%") ? "%" : ""}
                </span>
              </div>

              {/* Label */}
              <div className="font-[family-name:var(--font-source-sans)] text-sm text-white/75 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
