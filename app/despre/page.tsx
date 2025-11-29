"use client";

import { motion } from "framer-motion";
import { Award, Users, Target, Heart } from "lucide-react";

const team = [
  {
    name: "Alexandru Popescu",
    role: "Director General & Fondator",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    name: "Maria Ionescu",
    role: "Director de Producție",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
  {
    name: "Andrei Dumitrescu",
    role: "Director de Imagine",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
  },
  {
    name: "Elena Constantinescu",
    role: "Editor Șef",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
];

const values = [
  {
    icon: Target,
    title: "Excelență",
    description: "Ne dedicăm excelenței în fiecare proiect, de la concept până la livrare finală",
  },
  {
    icon: Heart,
    title: "Pasiune",
    description: "Pasiunea pentru cinema ne motivează să depășim limitele creativității",
  },
  {
    icon: Users,
    title: "Colaborare",
    description: "Lucrăm împreună cu clienții noștri pentru a realiza viziunea lor",
  },
  {
    icon: Award,
    title: "Inovație",
    description: "Adoptăm tehnologii noi și metode creative pentru rezultate unice",
  },
];

const milestones = [
  { year: "2009", event: "Înființarea OWH Studio" },
  { year: "2012", event: "Primul premiu TIFF" },
  { year: "2015", event: "Extinderea cu studio de 300mp" },
  { year: "2018", event: "100+ filme produse" },
  { year: "2020", event: "Lansarea serviciului de rental" },
  { year: "2023", event: "Cinematograf propriu" },
  { year: "2024", event: "15 ani de excelență" },
];

export default function DesprePage() {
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
            Despre <span className="text-accent">OWH Studio</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            De 15 ani, transformăm vise în realitate cinematografică
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="glass rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative aspect-video lg:aspect-auto min-h-[400px]">
                <img
                  src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=80"
                  alt="Studio"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Povestea Noastră</h2>
                <div className="space-y-4 text-gray-300 text-lg">
                  <p>
                    OWH Studio a fost înființat în 2009 cu o viziune simplă: să creăm conținut cinematografic autentic românesc care rezonează cu publicul local și internațional.
                  </p>
                  <p>
                    Începând ca un studio mic cu doar câțiva profesioniști pasionați, am crescut până să devenim unul dintre cele mai respectate studiouri de producție din România.
                  </p>
                  <p>
                    Astăzi, cu peste 500 de proiecte finalizate, un studio de producție de 300mp și propriul cinematograf, continuăm să împingem limitele creativității și tehnologiei în industria cinematografică românească.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Valorile <span className="text-accent">Noastre</span>
            </h2>
            <p className="text-gray-400 text-lg">Principiile care ne ghidează munca</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 rounded-2xl text-center hover:bg-white/10 transition-all"
              >
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon size={32} className="text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Cronologia <span className="text-accent">Noastră</span>
            </h2>
            <p className="text-gray-400 text-lg">Momente cheie din istoria OWH Studio</p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-accent/20" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                    <div className="glass p-6 rounded-2xl inline-block">
                      <div className="text-3xl font-bold text-accent mb-2">{milestone.year}</div>
                      <div className="text-lg text-gray-300">{milestone.event}</div>
                    </div>
                  </div>

                  <div className="w-4 h-4 bg-accent rounded-full z-10 border-4 border-primary" />

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Echipa <span className="text-accent">Noastră</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Profesioniști dedicați care fac magia să prindă viață
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-square mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-accent text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-12 rounded-3xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Proiecte" },
              { number: "200+", label: "Clienți" },
              { number: "50+", label: "Premii" },
              { number: "15", label: "Ani" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
