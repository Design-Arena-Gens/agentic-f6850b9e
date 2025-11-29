"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Play, Calendar, Clock, User, Award, ArrowLeft, Ticket } from "lucide-react";
import { use } from "react";

const filmsData: { [key: string]: any } = {
  "1": {
    id: 1,
    title: "Povești din București",
    year: "2024",
    category: "Documentar",
    duration: "95 min",
    director: "Ana Popescu",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&q=80",
    trailer: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    description: "O privire intimă și profundă asupra vieții moderne în capitala României. Documentarul explorează destinele a șase personaje din București, fiecare cu povestea sa unică, dar toate conectate prin ritmul și energia acestui oraș fascinant.",
    cast: ["Maria Popescu", "Ion Georgescu", "Elena Dumitrescu", "Andrei Marinescu"],
    awards: ["Premiul pentru Cel Mai Bun Documentar - TIFF 2024", "Premiul Publicului - Anonimul 2024"],
    rating: "8.5/10",
  },
  "2": {
    id: 2,
    title: "Lumina Munților",
    year: "2023",
    category: "Drama",
    duration: "110 min",
    director: "Mihai Ionescu",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920&q=80",
    trailer: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    description: "O dramă captivantă despre viață și supraviețuire în Carpați. Povestea urmărește o familie de păstori care luptă să-și păstreze tradiția în fața modernizării rapide.",
    cast: ["Constantin Florescu", "Ioana Petre", "Vlad Marinescu", "Ana Constantinescu"],
    awards: ["Cel Mai Bun Film - Gopo 2024", "Premiul pentru Regie - TIFF 2023"],
    rating: "9.0/10",
  },
  "3": {
    id: 3,
    title: "Unde se termină visele",
    year: "2024",
    category: "Thriller",
    duration: "105 min",
    director: "Elena Dumitrescu",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&q=80",
    trailer: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    description: "Un thriller psihologic care te ține în suspans până la final. Un psiholog își investighează propriile vise recurente, descoperind secrete înfricoșătoare despre trecutul său.",
    cast: ["Bogdan Ionescu", "Laura Petrescu", "Adrian Munteanu", "Cristina Stanciu"],
    awards: ["Cel Mai Bun Thriller - Film Festival 2024"],
    rating: "8.7/10",
  },
};

export default function FilmSingularPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const film = filmsData[id] || filmsData["1"];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen">
        <div className="absolute inset-0">
          <img
            src={film.image}
            alt={film.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
        </div>

        <div className="relative z-10 h-full flex items-end">
          <div className="max-w-7xl mx-auto px-4 pb-20 w-full">
            <Link
              href="/filme"
              className="inline-flex items-center gap-2 text-sm font-semibold mb-6 hover:text-accent transition-colors"
            >
              <ArrowLeft size={20} />
              Înapoi la Filme
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="inline-block px-4 py-2 bg-accent rounded-full text-sm font-semibold mb-4">
                {film.category}
              </span>

              <h1 className="text-5xl md:text-7xl font-bold mb-6">{film.title}</h1>

              <div className="flex flex-wrap gap-6 text-gray-300 mb-8">
                <div className="flex items-center gap-2">
                  <Calendar size={20} className="text-accent" />
                  <span>{film.year}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-accent" />
                  <span>{film.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User size={20} className="text-accent" />
                  <span>Regizor: {film.director}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award size={20} className="text-accent" />
                  <span>Rating: {film.rating}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold transition-all flex items-center justify-center gap-2 transform hover:scale-105">
                  <Play className="fill-white" size={20} />
                  Vizionează Trailer
                </button>
                <Link
                  href="/bilete"
                  className="px-8 py-4 glass hover:bg-white/10 text-white rounded-full font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <Ticket size={20} />
                  Cumpără Bilete
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-primary to-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold mb-6">Despre Film</h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  {film.description}
                </p>

                {/* Cast */}
                <h3 className="text-2xl font-bold mb-4">Distribuție</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-8">
                  {film.cast.map((actor: string, index: number) => (
                    <div key={index} className="glass p-4 rounded-lg text-center">
                      <div className="w-16 h-16 bg-accent/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                        <User size={32} className="text-accent" />
                      </div>
                      <p className="text-sm font-semibold">{actor}</p>
                    </div>
                  ))}
                </div>

                {/* Trailer Embed */}
                <h3 className="text-2xl font-bold mb-4">Trailer Official</h3>
                <div className="aspect-video bg-black/50 rounded-2xl overflow-hidden glass flex items-center justify-center">
                  <div className="text-center">
                    <Play className="w-20 h-20 text-accent mx-auto mb-4" />
                    <p className="text-gray-400">Trailer disponibil în curând</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass p-6 rounded-2xl sticky top-32"
              >
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Award className="text-accent" />
                  Premii și Distincții
                </h3>
                <ul className="space-y-4">
                  {film.awards.map((award: string, index: number) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-gray-300">{award}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-8 border-t border-white/10">
                  <h4 className="font-bold mb-4">Informații Tehnice</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Anul Lansării:</span>
                      <span className="font-semibold">{film.year}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Durată:</span>
                      <span className="font-semibold">{film.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Gen:</span>
                      <span className="font-semibold">{film.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Rating:</span>
                      <span className="font-semibold text-accent">{film.rating}</span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/bilete"
                  className="w-full mt-8 px-6 py-3 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <Ticket size={20} />
                  Rezervă Bilete
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Films */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Filme Similare</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.values(filmsData)
              .filter((f: any) => f.id !== film.id)
              .slice(0, 4)
              .map((relatedFilm: any) => (
                <Link key={relatedFilm.id} href={`/filme/${relatedFilm.id}`}>
                  <div className="group relative overflow-hidden rounded-2xl aspect-[2/3] cursor-pointer">
                    <img
                      src={relatedFilm.image}
                      alt={relatedFilm.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-lg font-bold">{relatedFilm.title}</h3>
                      <p className="text-sm text-gray-300">{relatedFilm.year}</p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
