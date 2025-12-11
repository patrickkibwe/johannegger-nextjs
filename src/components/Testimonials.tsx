const testimonials = [
  {
    quote: "Une expérience inoubliable ! Johann nous a guidés jusqu'au sommet du Mont Rose dans des conditions parfaites. Sa connaissance de la montagne et son calme sont rassurants.",
    author: "Marc D.",
    location: "Lausanne",
  },
  {
    quote: "Premier ski de randonnée avec Johann. Il a su s'adapter à notre niveau et nous faire découvrir des paysages à couper le souffle. Je recommande vivement !",
    author: "Sophie L.",
    location: "Genève",
  },
  {
    quote: "Professionnel, passionné et pédagogue. Johann transmet son amour de la montagne avec générosité. Une semaine d'alpinisme qui restera gravée dans ma mémoire.",
    author: "Pierre M.",
    location: "Fribourg",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-xl mb-12">
          <p className="text-neutral-500 text-sm tracking-widest uppercase mb-4">
            Témoignages
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 mb-4">
            Ce qu&apos;ils disent
          </h2>
          <p className="text-neutral-600">
            Découvrez les avis de ceux qui ont vécu l&apos;aventure.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 border border-neutral-200 rounded-lg"
            >
              {/* Quote */}
              <p className="text-neutral-600 leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-neutral-100">
                <div className="w-10 h-10 rounded-full bg-neutral-200 flex items-center justify-center text-neutral-600 text-sm font-medium">
                  {testimonial.author.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="font-medium text-neutral-900 text-sm">
                    {testimonial.author}
                  </div>
                  <div className="text-xs text-neutral-500">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-neutral-200">
          <div className="text-center">
            <div className="text-2xl font-semibold text-neutral-900">4.9/5</div>
            <div className="text-sm text-neutral-500">Note moyenne</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-neutral-900">200+</div>
            <div className="text-sm text-neutral-500">Avis clients</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-neutral-900">98%</div>
            <div className="text-sm text-neutral-500">Recommandent</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-neutral-900">15+</div>
            <div className="text-sm text-neutral-500">Ans d&apos;expérience</div>
          </div>
        </div>
      </div>
    </section>
  );
}
