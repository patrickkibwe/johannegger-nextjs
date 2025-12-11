"use client";

import { useState } from "react";
import { Metadata } from "next";

const contactInfo = [
  {
    icon: "📍",
    title: "Adresse",
    content: "Fribourg, Suisse",
  },
  {
    icon: "📧",
    title: "Email",
    content: "info@johannegger.ch",
    href: "mailto:info@johannegger.ch",
  },
  {
    icon: "📞",
    title: "Téléphone",
    content: "+41 79 123 45 67",
    href: "tel:+41791234567",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    activity: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", activity: "", message: "" });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1E3A5F] to-[#0F1E2E]">
        <div className="relative z-10 text-center px-6 pt-20">
          <span className="inline-block font-[family-name:var(--font-montserrat)] text-xs font-bold text-[#C45C26] uppercase tracking-[4px] mb-4">
            Prenons contact
          </span>
          <h1 className="font-[family-name:var(--font-montserrat)] text-4xl md:text-6xl font-bold text-white mb-6">
            Contactez<span className="text-[#C45C26]">-moi</span>
          </h1>
          <p className="font-[family-name:var(--font-source-sans)] text-lg text-white/85 max-w-2xl mx-auto">
            Vous avez un projet en montagne ? Une question ? N&apos;hésitez pas à me contacter.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#1E3A5F] mb-8">
                Informations de contact
              </h2>
              <p className="font-[family-name:var(--font-source-sans)] text-lg text-[#4A5568] leading-relaxed mb-10">
                Je suis disponible pour répondre à toutes vos questions et vous
                accompagner dans la préparation de votre aventure en montagne.
              </p>

              <div className="space-y-6 mb-10">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="text-2xl">{info.icon}</span>
                    <div>
                      <h3 className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-[#1E3A5F] uppercase tracking-wider mb-1">
                        {info.title}
                      </h3>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="font-[family-name:var(--font-source-sans)] text-lg text-[#4A5568] hover:text-[#C45C26] transition-colors duration-300"
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="font-[family-name:var(--font-source-sans)] text-lg text-[#4A5568]">
                          {info.content}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-[#1E3A5F] uppercase tracking-wider mb-4">
                  Suivez-moi
                </h3>
                <div className="flex gap-3">
                  {["Facebook", "Instagram", "LinkedIn"].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="w-12 h-12 bg-[#F7FAFC] rounded-full flex items-center justify-center text-[#1E3A5F] hover:bg-[#C45C26] hover:text-white transition-all duration-300"
                      aria-label={social}
                    >
                      {social === "Facebook" && (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                      )}
                      {social === "Instagram" && (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                      )}
                      {social === "LinkedIn" && (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-[#F7FAFC] p-8 md:p-10 rounded-2xl">
                <h2 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-[#1E3A5F] mb-6">
                  Envoyez-moi un message
                </h2>

                {submitted ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#1E3A5F] mb-2">
                      Message envoyé !
                    </h3>
                    <p className="font-[family-name:var(--font-source-sans)] text-[#4A5568]">
                      Je vous répondrai dans les plus brefs délais.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block font-[family-name:var(--font-montserrat)] text-sm font-semibold text-[#1E3A5F] mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#C45C26] focus:ring-2 focus:ring-[#C45C26]/20 outline-none transition-all duration-300"
                        placeholder="Votre nom"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block font-[family-name:var(--font-montserrat)] text-sm font-semibold text-[#1E3A5F] mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#C45C26] focus:ring-2 focus:ring-[#C45C26]/20 outline-none transition-all duration-300"
                          placeholder="votre@email.ch"
                        />
                      </div>
                      <div>
                        <label className="block font-[family-name:var(--font-montserrat)] text-sm font-semibold text-[#1E3A5F] mb-2">
                          Téléphone
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#C45C26] focus:ring-2 focus:ring-[#C45C26]/20 outline-none transition-all duration-300"
                          placeholder="+41 79 XXX XX XX"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-[family-name:var(--font-montserrat)] text-sm font-semibold text-[#1E3A5F] mb-2">
                        Activité souhaitée
                      </label>
                      <select
                        value={formData.activity}
                        onChange={(e) => setFormData({ ...formData, activity: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#C45C26] focus:ring-2 focus:ring-[#C45C26]/20 outline-none transition-all duration-300"
                      >
                        <option value="">Sélectionnez une activité</option>
                        <option value="alpinisme">Alpinisme</option>
                        <option value="ski-randonnee">Ski de randonnée</option>
                        <option value="cascade-glace">Cascade de glace</option>
                        <option value="randonnee-glaciaire">Randonnée glaciaire</option>
                        <option value="via-ferrata">Via Ferrata</option>
                        <option value="escalade">Escalade</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-[family-name:var(--font-montserrat)] text-sm font-semibold text-[#1E3A5F] mb-2">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#C45C26] focus:ring-2 focus:ring-[#C45C26]/20 outline-none transition-all duration-300 resize-none"
                        placeholder="Décrivez votre projet, vos dates souhaitées, votre niveau..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white uppercase tracking-wider px-8 py-4 bg-[#C45C26] rounded-lg hover:bg-[#9C4221] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
