"use client";

import { motion } from "framer-motion";
import { Tv, Radio, Play, Calendar } from "lucide-react";
import Link from "next/link";

const shows = [
  {
    title: "Cinematograful de Azi",
    category: "Talk Show",
    description: "Discuții despre industria cinematografică românească cu invitați speciali",
    schedule: "Luni, 20:00",
    image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=800&q=80",
    episodes: 24,
    season: 3,
  },
  {
    title: "În Culisele Producției",
    category: "Documentary Series",
    description: "Procesul de creare a filmelor românești, văzut din interior",
    schedule: "Miercuri, 21:00",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
    episodes: 12,
    season: 2,
  },
  {
    title: "Scurtmetraj LIVE",
    category: "Competition Show",
    description: "Competiție de scurtmetraje cu filmări în direct și votare publicului",
    schedule: "Vineri, 22:00",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80",
    episodes: 16,
    season: 1,
  },
  {
    title: "Povești de Film",
    category: "Interview Series",
    description: "Interviuri aprofundate cu marii regizori și actori români",
    schedule: "Duminică, 19:00",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80",
    episodes: 20,
    season: 4,
  },
];

const services = [
  {
    icon: Tv,
    title: "Producție Emisiuni TV",
    description: "Producție completă de emisiuni pentru canale TV",
    features: [
      "Dezvoltare format",
      "Scenarii și storyboard",
      "Casting și crew",
      "Filmări în studio sau exterior",
      "Post-producție completă",
      "Livrare pentru broadcast",
    ],
  },
  {
    icon: Radio,
    title: "Formate Originale",
    description: "Creăm concepte unice pentru emisiuni TV",
    features: [
      "Research & development",
      "Format originale",
      "Pilot episodes",
      "Format testing",
      "Documentație completă",
      "Rights management",
    ],
  },
  {
    icon: Play,
    title: "Studio Recording",
    description: "Studio profesional echipat pentru emisiuni live și înregistrate",
    features: [
      "Studio multi-cameră",
      "Live streaming",
      "Set design custom",
      "Green screen disponibil",
      "Public live shows",
      "Technical director",
    ],
  },
];

export default function EmisiuniPage() {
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
            Producție <span className="text-accent">Emisiuni</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Creăm și producem emisiuni TV captivante - de la concept la difuzare
          </p>
        </motion.div>

        {/* Current Shows */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              Emisiunile <span className="text-accent">Noastre</span>
            </h2>
            <p className="text-gray-400 text-lg">Programe TV originale produse de OWH Studio</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {shows.map((show, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={show.image}
                    alt={show.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />

                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 bg-accent/80 backdrop-blur-sm rounded-full text-sm font-semibold">
                      {show.category}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-accent/30 backdrop-blur-sm flex items-center justify-center">
                      <Play className="w-8 h-8 fill-white" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors">
                    {show.title}
                  </h3>
                  <p className="text-gray-400 mb-4">{show.description}</p>

                  <div className="flex items-center gap-4 text-sm text-gray-300 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-accent" />
                      {show.schedule}
                    </div>
                    <div className="flex items-center gap-2">
                      <Tv size={16} className="text-accent" />
                      S{show.season} • {show.episodes} episoade
                    </div>
                  </div>

                  <button className="px-6 py-3 bg-accent/20 hover:bg-accent text-white rounded-full font-semibold transition-all w-full group-hover:bg-accent">
                    Vezi Episoade
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              Servicii <span className="text-accent">Producție TV</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Oferim soluții complete pentru producția emisiunilor tale TV
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 rounded-2xl hover:bg-white/10 transition-all"
              >
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                  <service.icon size={32} className="text-accent" />
                </div>

                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.description}</p>

                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Studio Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="glass rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative aspect-video lg:aspect-auto">
                <img
                  src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&q=80"
                  alt="Studio"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Studioul <span className="text-accent">Nostru</span>
                </h2>
                <p className="text-gray-300 text-lg mb-8">
                  Studio profesional de 300mp echipat cu tehnologie de ultimă generație pentru producții TV de calitate superioară.
                </p>

                <ul className="space-y-4 mb-8">
                  {[
                    "5 camere broadcast 4K",
                    "Sistem multi-track audio profesional",
                    "Iluminare LED controlată computerizat",
                    "Green screen 6m x 4m",
                    "Control room cu live switching",
                    "Capacitate 100 persoane public",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 bg-accent rounded-full" />
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contacte"
                  className="inline-block px-8 py-4 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold transition-all text-center"
                >
                  Programează Vizită Studio
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-12 md:p-16 rounded-3xl text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ai un concept de <span className="text-accent">emisiune</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Vino cu ideea ta și o transformăm împreună într-o emisiune TV de succes
          </p>
          <Link
            href="/contacte"
            className="inline-block px-10 py-5 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold text-lg transition-all transform hover:scale-105"
          >
            Discută Proiectul Tău
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
