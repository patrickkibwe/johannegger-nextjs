const testimonials = [
  {
    quote:
      "Une expérience inoubliable ! Johann nous a guidés jusqu'au sommet du Mont Rose dans des conditions parfaites. Sa connaissance de la montagne et son calme sont rassurants.",
    author: "Marc D.",
    location: "Lausanne",
    initials: "MD",
    gradient: "from-[#1E3A5F] to-[#2E5077]",
  },
  {
    quote:
      "Premier ski de randonnée avec Johann. Il a su s'adapter à notre niveau et nous faire découvrir des paysages à couper le souffle. Je recommande vivement !",
    author: "Sophie L.",
    location: "Genève",
    initials: "SL",
    gradient: "from-[#C45C26] to-[#DD6B20]",
  },
  {
    quote:
      "Professionnel, passionné et pédagogue. Johann transmet son amour de la montagne avec générosité. Une semaine d'alpinisme qui restera gravée dans ma mémoire.",
    author: "Pierre M.",
    location: "Fribourg",
    initials: "PM",
    gradient: "from-[#1E3A5F] to-[#2E5077]",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block font-[family-name:var(--font-montserrat)] text-xs font-bold text-[#C45C26] uppercase tracking-[4px] mb-4">
            Témoignages
          </span>
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl font-bold text-[#1E3A5F] mb-6">
            Ce qu&apos;ils disent de leur expérience
          </h2>
          <div className="w-16 h-1 bg-[#C45C26] mx-auto rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Quote Mark */}
              <div className="text-[#C45C26] text-5xl font-serif leading-none mb-5">
                &ldquo;
              </div>

              {/* Quote */}
              <p className="font-[family-name:var(--font-source-sans)] text-[17px] italic text-[#4A5568] leading-7 mb-6">
                {testimonial.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-[family-name:var(--font-montserrat)] font-semibold text-lg`}
                >
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-[family-name:var(--font-montserrat)] text-[15px] font-semibold text-[#1E3A5F]">
                    {testimonial.author}
                  </div>
                  <div className="font-[family-name:var(--font-source-sans)] text-sm text-[#718096]">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
