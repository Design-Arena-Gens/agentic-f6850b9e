"use client";

import { motion } from "framer-motion";
import { Video, Film, Tv, TrendingUp, Users, Target } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Video,
    title: "Video Corporate",
    description: "Prezentări profesionale pentru compania ta",
    features: ["Brand video", "Prezentări corporative", "Training videos", "Events coverage"],
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80",
  },
  {
    icon: TrendingUp,
    title: "Conținut Social Media",
    description: "Video optimizat pentru platforme sociale",
    features: ["Reel-uri Instagram", "TikTok content", "YouTube videos", "Campanii advertise"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
  },
  {
    icon: Film,
    title: "Spot Publicitar",
    description: "Producție completă de reclame TV și online",
    features: ["Concept creativ", "Storyboard", "Producție", "Post-producție"],
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
  },
  {
    icon: Users,
    title: "Video Testimonial",
    description: "Capturăm povești autentice ale clienților tăi",
    features: ["Interviuri", "Case studies", "Success stories", "Customer reviews"],
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
  },
  {
    icon: Target,
    title: "Video Produs",
    description: "Prezintă produsele într-o lumină premium",
    features: ["Product demo", "Unboxing", "Lifestyle shots", "360° product views"],
    image: "https://images.unsplash.com/photo-1505778276668-26b3ff7af103?w=800&q=80",
  },
  {
    icon: Tv,
    title: "Video Explicativ",
    description: "Explică concepte complexe simplu și vizual",
    features: ["Animație 2D/3D", "Motion graphics", "Explainer videos", "Tutorial videos"],
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
  },
];

const process = [
  {
    step: "01",
    title: "Consultare & Brief",
    description: "Discutăm despre viziunea ta și obiectivele proiectului",
  },
  {
    step: "02",
    title: "Concept & Scenariul",
    description: "Dezvoltăm conceptul creativ și scriptul video",
  },
  {
    step: "03",
    title: "Pre-Producție",
    description: "Planificăm toate detaliile: casting, locații, echipament",
  },
  {
    step: "04",
    title: "Producție",
    description: "Filmăm cu echipament profesional și echipă experimentată",
  },
  {
    step: "05",
    title: "Post-Producție",
    description: "Editing, color grading, sound design, VFX",
  },
  {
    step: "06",
    title: "Livrare & Revizii",
    description: "Livrăm produsul final în toate formatele necesare",
  },
];

export default function ProductieVideoPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Producție <span className="text-accent">Video</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Transformăm ideile tale în conținut video captivant care lasă impresii de durată
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-video mb-6">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute top-6 left-6">
                  <div className="w-12 h-12 bg-accent/80 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <service.icon size={24} />
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 mb-4">{service.description}</p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Procesul <span className="text-accent">Nostru</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              De la idee la ecran, fiecare proiect urmează un proces bine definit
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 rounded-2xl relative overflow-hidden group hover:bg-white/10 transition-all"
              >
                <div className="absolute top-0 right-0 text-8xl font-bold text-accent/5 group-hover:text-accent/10 transition-colors">
                  {item.step}
                </div>

                <div className="relative z-10">
                  <div className="text-accent font-bold text-xl mb-3">{item.step}</div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32"
        >
          {[
            { number: "500+", label: "Proiecte Finalizate" },
            { number: "200+", label: "Clienți Mulțumiți" },
            { number: "50+", label: "Premii Câștigate" },
            { number: "15+", label: "Ani Experiență" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-12 md:p-16 rounded-3xl text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Gata să începem <span className="text-accent">proiectul tău</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Contactează-ne pentru o consultare gratuită și o ofertă personalizată
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contacte"
                className="px-10 py-5 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold text-lg transition-all transform hover:scale-105"
              >
                Solicită Ofertă
              </Link>
              <Link
                href="/filme"
                className="px-10 py-5 glass hover:bg-white/10 text-white rounded-full font-semibold text-lg transition-all"
              >
                Vezi Portofoliu
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
