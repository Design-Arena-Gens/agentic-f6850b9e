"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Play, Filter } from "lucide-react";

const films = [
  {
    id: 1,
    title: "Povești din București",
    year: "2024",
    category: "Documentar",
    duration: "95 min",
    director: "Ana Popescu",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
    description: "O privire intimă asupra vieții moderne în capitala României",
  },
  {
    id: 2,
    title: "Lumina Munților",
    year: "2023",
    category: "Drama",
    duration: "110 min",
    director: "Mihai Ionescu",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80",
    description: "O dramă captivantă despre viață și supraviețuire în Carpați",
  },
  {
    id: 3,
    title: "Unde se termină visele",
    year: "2024",
    category: "Thriller",
    duration: "105 min",
    director: "Elena Dumitrescu",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80",
    description: "Un thriller psihologic care te ține în suspans până la final",
  },
  {
    id: 4,
    title: "Ecouri din trecut",
    year: "2023",
    category: "Horror",
    duration: "88 min",
    director: "Cristian Popa",
    image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=800&q=80",
    description: "Horror atmospheric bazat pe legende românești",
  },
  {
    id: 5,
    title: "Vară în Delta",
    year: "2024",
    category: "Comedie",
    duration: "98 min",
    director: "Andrei Marinescu",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&q=80",
    description: "O comedie romantică pe fundalul pitoresc al Deltei Dunării",
  },
  {
    id: 6,
    title: "Ultima Trenă",
    year: "2023",
    category: "Drama",
    duration: "120 min",
    director: "Maria Constantinescu",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
    description: "Povestea unei călătorii care schimbă destinele",
  },
  {
    id: 7,
    title: "Noapte de Vară",
    year: "2024",
    category: "Romantic",
    duration: "92 min",
    director: "Vlad Georgescu",
    image: "https://images.unsplash.com/photo-1516410529446-2c777cb7366d?w=800&q=80",
    description: "O poveste de dragoste modernă în București",
  },
  {
    id: 8,
    title: "Teritoriu Necunoscut",
    year: "2023",
    category: "Aventură",
    duration: "115 min",
    director: "Radu Niculescu",
    image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80",
    description: "O expediție periculoasă în inima munților Carpați",
  },
];

const categories = ["Toate", "Drama", "Thriller", "Horror", "Comedie", "Documentar", "Romantic", "Aventură"];

export default function FilmePage() {
  const [selectedCategory, setSelectedCategory] = useState("Toate");

  const filteredFilms = selectedCategory === "Toate"
    ? films
    : films.filter(film => film.category === selectedCategory);

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Arhiva <span className="text-accent">Filmelor</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Explorează colecția noastră de producții cinematografice originale
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <Filter className="text-accent" size={20} />
            <span className="text-sm font-semibold text-gray-400">Filtrează după categorie</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-accent text-white"
                    : "glass hover:bg-white/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Films Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFilms.map((film, index) => (
            <motion.div
              key={film.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={`/filme/${film.id}`}>
                <div className="group relative overflow-hidden rounded-2xl aspect-[2/3] cursor-pointer">
                  <img
                    src={film.image}
                    alt={film.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                  {/* Content - Always Visible */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block px-3 py-1 bg-accent/80 backdrop-blur-sm rounded-full text-xs font-semibold mb-2">
                      {film.category}
                    </span>
                    <h3 className="text-xl font-bold mb-1">{film.title}</h3>
                    <p className="text-sm text-gray-300">{film.year} • {film.duration}</p>
                  </div>

                  {/* Hover Content */}
                  <div className="absolute inset-0 flex flex-col justify-center items-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-20 h-20 rounded-full bg-accent/30 backdrop-blur-sm flex items-center justify-center mb-4 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <Play className="w-10 h-10 text-white fill-white" />
                    </div>
                    <p className="text-center text-sm text-gray-200 mb-2">{film.description}</p>
                    <p className="text-xs text-gray-400">Regizor: {film.director}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredFilms.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-400">Nu am găsit filme în această categorie</p>
          </div>
        )}
      </div>
    </div>
  );
}
