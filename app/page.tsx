"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Play, Camera, Film, Award } from "lucide-react";

const films = [
  {
    id: 1,
    title: "Povești din București",
    year: "2024",
    category: "Documentar",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
  },
  {
    id: 2,
    title: "Lumina Munților",
    year: "2023",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80",
  },
  {
    id: 3,
    title: "Unde se termină visele",
    year: "2024",
    category: "Thriller",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80",
  },
  {
    id: 4,
    title: "Ecouri din trecut",
    year: "2023",
    category: "Horror",
    image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=800&q=80",
  },
];

const services = [
  {
    icon: Film,
    title: "Producție Film",
    description: "De la concept la ecran, transformăm viziunile în realitate cinematografică",
  },
  {
    icon: Camera,
    title: "Producție Video",
    description: "Conținut premium pentru brand-uri și companii moderne",
  },
  {
    icon: Play,
    title: "Emisiuni TV",
    description: "Producție completă de emisiuni și formate TV originale",
  },
  {
    icon: Award,
    title: "Rental Echipamente",
    description: "Cameră, lumini, sunet - tot ce ai nevoie pentru producția ta",
  },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/50 to-primary z-10" />
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-40"
            poster="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&q=80"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-film-projector-light-4129-large.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="text-gradient">OWH</span> STUDIO
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Creăm povești vizuale care lasă urme. Studio de producție film, video și TV din România.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/filme"
                className="px-8 py-4 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold transition-all transform hover:scale-105"
              >
                Explorează Filmele
              </Link>
              <Link
                href="/contacte"
                className="px-8 py-4 glass hover:bg-white/10 text-white rounded-full font-semibold transition-all"
              >
                Contactează-ne
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-primary to-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Serviciile <span className="text-accent">Noastre</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Oferim soluții complete pentru producția ta audio-vizuală
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-2xl hover:bg-white/10 transition-all group cursor-pointer"
              >
                <service.icon className="w-12 h-12 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Films Archive Section */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-12"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Arhiva <span className="text-accent">Filmelor</span>
              </h2>
              <p className="text-gray-400 text-lg">Descoperă portofoliul nostru cinematic</p>
            </div>
            <Link
              href="/filme"
              className="hidden md:block text-accent hover:underline font-semibold"
            >
              Vezi Toate →
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {films.map((film, index) => (
              <motion.div
                key={film.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/filme/${film.id}`}>
                  <div className="group relative overflow-hidden rounded-2xl aspect-[2/3] cursor-pointer">
                    <img
                      src={film.image}
                      alt={film.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-accent text-sm font-semibold">{film.category}</span>
                      <h3 className="text-xl font-bold mt-1">{film.title}</h3>
                      <p className="text-gray-400 text-sm">{film.year}</p>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-16 h-16 rounded-full bg-accent/20 backdrop-blur-sm flex items-center justify-center">
                        <Play className="w-8 h-8 text-white fill-white" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <Link
            href="/filme"
            className="md:hidden block text-center mt-8 text-accent hover:underline font-semibold"
          >
            Vezi Toate Filmele →
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 bg-gradient-to-b from-black to-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Hai să creăm ceva <span className="text-accent">extraordinar</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Indiferent de viziunea ta, suntem aici să o transformăm în realitate
            </p>
            <Link
              href="/contacte"
              className="inline-block px-10 py-5 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold text-lg transition-all transform hover:scale-105"
            >
              Începe un Proiect
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
