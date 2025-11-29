"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Users, Film } from "lucide-react";
import { useState } from "react";

const events = [
  {
    id: 1,
    title: "Premiera: Povești din București",
    date: "15 Decembrie 2024",
    time: "19:00",
    location: "Cinema OWH, Sala 1",
    type: "Premieră",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
    description: "Vizionare specială urmată de Q&A cu echipa de producție",
    capacity: 120,
  },
  {
    id: 2,
    title: "Workshop: Cinematografie Digitală",
    date: "18 Decembrie 2024",
    time: "10:00 - 16:00",
    location: "OWH Studio",
    type: "Workshop",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80",
    description: "Curs intensiv despre tehnicile moderne de cinematografie",
    capacity: 20,
  },
  {
    id: 3,
    title: "Filmări Live: Cinematograful de Azi",
    date: "20 Decembrie 2024",
    time: "20:00",
    location: "OWH Studio, Sala A",
    type: "Înregistrare Live",
    image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=800&q=80",
    description: "Asistă la înregistrarea emisiunii cu invitat special",
    capacity: 50,
  },
  {
    id: 4,
    title: "Maraton Horror Românesc",
    date: "22 Decembrie 2024",
    time: "18:00 - 02:00",
    location: "Cinema OWH, Sala 1",
    type: "Maraton Film",
    image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=800&q=80",
    description: "4 filme de horror românești back-to-back",
    capacity: 100,
  },
  {
    id: 5,
    title: "Masterclass: Montaj cu Adobe Premiere",
    date: "27 Decembrie 2024",
    time: "14:00 - 18:00",
    location: "OWH Studio, Sala Post-Producție",
    type: "Masterclass",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
    description: "Tehnici avansate de editare cu editor profesionist",
    capacity: 15,
  },
  {
    id: 6,
    title: "Festival Scurtmetraje OWH 2024",
    date: "30 Decembrie 2024",
    time: "17:00 - 23:00",
    location: "Cinema OWH, Ambele Săli",
    type: "Festival",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80",
    description: "Selecție de 20 scurtmetraje românești + premii",
    capacity: 200,
  },
];

const months = [
  "Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie",
  "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"
];

export default function CronografPage() {
  const [selectedType, setSelectedType] = useState("Toate");
  const types = ["Toate", "Premieră", "Workshop", "Masterclass", "Festival", "Înregistrare Live", "Maraton Film"];

  const filteredEvents = selectedType === "Toate"
    ? events
    : events.filter(event => event.type === selectedType);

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
            <span className="text-accent">CRONOGRAF</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Evenimente, workshops și premiere la OWH Studio
          </p>
        </motion.div>

        {/* Calendar Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-8 rounded-3xl mb-12"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold">Decembrie 2024</h2>
              <p className="text-gray-400 mt-1">6 evenimente programate</p>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="text-accent" size={32} />
            </div>
          </div>

          {/* Mini Calendar */}
          <div className="grid grid-cols-7 gap-2 mb-6">
            {["L", "M", "M", "J", "V", "S", "D"].map((day, index) => (
              <div key={index} className="text-center text-sm font-bold text-gray-400 py-2">
                {day}
              </div>
            ))}
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
              const hasEvent = [15, 18, 20, 22, 27, 30].includes(day);
              return (
                <div
                  key={day}
                  className={`aspect-square flex items-center justify-center rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                    hasEvent
                      ? "bg-accent text-white"
                      : "bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-3">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedType === type
                    ? "bg-accent text-white"
                    : "glass hover:bg-white/10"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Events List */}
        <div className="space-y-6">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all group"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Image */}
                <div className="relative aspect-video md:aspect-auto overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />

                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 bg-accent/80 backdrop-blur-sm rounded-full text-sm font-semibold">
                      {event.type}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="md:col-span-2 p-6 md:p-8">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-accent transition-colors">
                    {event.title}
                  </h3>

                  <p className="text-gray-300 mb-6">{event.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Calendar size={20} className="text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Data</p>
                        <p className="font-semibold">{event.date}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock size={20} className="text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Oră</p>
                        <p className="font-semibold">{event.time}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin size={20} className="text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Locație</p>
                        <p className="font-semibold">{event.location}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Users size={20} className="text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Capacitate</p>
                        <p className="font-semibold">{event.capacity} persoane</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="px-8 py-3 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold transition-all flex items-center justify-center gap-2">
                      <Film size={20} />
                      Înscrie-te Acum
                    </button>
                    <button className="px-8 py-3 glass hover:bg-white/10 text-white rounded-full font-semibold transition-all">
                      Detalii Complete
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-20 glass rounded-2xl">
            <Calendar className="w-20 h-20 text-accent mx-auto mb-4" />
            <p className="text-xl text-gray-400">Nu există evenimente în această categorie</p>
          </div>
        )}

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 glass p-12 rounded-3xl text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Fii la curent cu <span className="text-accent">evenimentele</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Abonează-te la newsletter pentru a primi notificări despre evenimente noi
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="email@exemplu.ro"
              className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-full focus:border-accent focus:outline-none transition-colors"
            />
            <button className="px-8 py-4 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold transition-all whitespace-nowrap">
              Abonează-te
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
