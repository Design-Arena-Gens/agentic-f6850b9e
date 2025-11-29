"use client";

import { motion } from "framer-motion";
import { Ticket, Calendar, MapPin, Clock, CreditCard } from "lucide-react";
import { useState } from "react";

const screenings = [
  {
    id: 1,
    film: "Povești din București",
    date: "15 Decembrie 2024",
    time: "19:00",
    location: "Cinema OWH, Sala 1",
    price: "30 RON",
    seats: 45,
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
  },
  {
    id: 2,
    film: "Lumina Munților",
    date: "16 Decembrie 2024",
    time: "20:30",
    location: "Cinema OWH, Sala 2",
    price: "35 RON",
    seats: 28,
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80",
  },
  {
    id: 3,
    film: "Unde se termină visele",
    date: "17 Decembrie 2024",
    time: "21:00",
    location: "Cinema OWH, Sala 1",
    price: "30 RON",
    seats: 62,
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80",
  },
  {
    id: 4,
    film: "Noapte de Vară",
    date: "18 Decembrie 2024",
    time: "19:30",
    location: "Cinema OWH, Sala 2",
    price: "30 RON",
    seats: 38,
    image: "https://images.unsplash.com/photo-1516410529446-2c777cb7366d?w=800&q=80",
  },
  {
    id: 5,
    film: "Ecouri din trecut",
    date: "19 Decembrie 2024",
    time: "22:00",
    location: "Cinema OWH, Sala 1",
    price: "35 RON",
    seats: 51,
    image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=800&q=80",
  },
  {
    id: 6,
    film: "Vară în Delta",
    date: "20 Decembrie 2024",
    time: "18:00",
    location: "Cinema OWH, Sala 2",
    price: "30 RON",
    seats: 42,
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&q=80",
  },
];

export default function BiletePage() {
  const [selectedScreening, setSelectedScreening] = useState<number | null>(null);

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
            Rezervare <span className="text-accent">Bilete</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Vizionează filmele noastre în cinematograful OWH Studio
          </p>
        </motion.div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass p-6 rounded-2xl text-center"
          >
            <Ticket className="w-10 h-10 text-accent mx-auto mb-3" />
            <h3 className="font-bold mb-1">Bilete Online</h3>
            <p className="text-sm text-gray-400">Rezervă rapid și ușor</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass p-6 rounded-2xl text-center"
          >
            <MapPin className="w-10 h-10 text-accent mx-auto mb-3" />
            <h3 className="font-bold mb-1">Locație Centrală</h3>
            <p className="text-sm text-gray-400">În inima Bucureștiului</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass p-6 rounded-2xl text-center"
          >
            <CreditCard className="w-10 h-10 text-accent mx-auto mb-3" />
            <h3 className="font-bold mb-1">Plată Securizată</h3>
            <p className="text-sm text-gray-400">Card sau transfer</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass p-6 rounded-2xl text-center"
          >
            <Clock className="w-10 h-10 text-accent mx-auto mb-3" />
            <h3 className="font-bold mb-1">Programe Variate</h3>
            <p className="text-sm text-gray-400">Proiecții zilnice</p>
          </motion.div>
        </div>

        {/* Screenings Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Proiecții Disponibile</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {screenings.map((screening, index) => (
              <motion.div
                key={screening.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all cursor-pointer ${
                  selectedScreening === screening.id ? "ring-2 ring-accent" : ""
                }`}
                onClick={() => setSelectedScreening(screening.id)}
              >
                <div className="relative aspect-video">
                  <img
                    src={screening.image}
                    alt={screening.film}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-accent rounded-full text-sm font-semibold">
                      {screening.price}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-4">{screening.film}</h3>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-gray-300">
                      <Calendar size={16} className="text-accent" />
                      <span>{screening.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-300">
                      <Clock size={16} className="text-accent" />
                      <span>{screening.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-300">
                      <MapPin size={16} className="text-accent" />
                      <span>{screening.location}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm text-gray-400">Locuri disponibile</span>
                      <span className="font-bold text-accent">{screening.seats}</span>
                    </div>

                    <button className="w-full px-6 py-3 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold transition-all">
                      Rezervă Acum
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Cinema Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl overflow-hidden mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative aspect-video lg:aspect-auto">
              <img
                src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80"
                alt="Cinema"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Cinematograful <span className="text-accent">OWH</span>
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Două săli de cinema moderne echipate cu tehnologie de ultimă generație pentru o experiență cinematografică unică.
              </p>

              <ul className="space-y-4">
                {[
                  "Scaune ergonomice premium",
                  "Sunet Dolby Atmos",
                  "Proiecție 4K Laser",
                  "Climatizare modernă",
                  "Bar cu snacks și băuturi",
                  "Acces persoane cu dizabilități",
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                    </div>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Pricing Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-12 rounded-2xl"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Tarife și Reduceri</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 rounded-xl bg-white/5">
              <div className="text-4xl font-bold text-accent mb-2">30 RON</div>
              <div className="text-gray-400">Bilet Standard</div>
            </div>

            <div className="text-center p-6 rounded-xl bg-white/5">
              <div className="text-4xl font-bold text-accent mb-2">25 RON</div>
              <div className="text-gray-400">Studenți & Elevi</div>
            </div>

            <div className="text-center p-6 rounded-xl bg-white/5">
              <div className="text-4xl font-bold text-accent mb-2">20 RON</div>
              <div className="text-gray-400">Pensionari</div>
            </div>
          </div>

          <div className="text-center text-gray-400 text-sm">
            * Prezentarea legitimației este obligatorie pentru biletele cu reducere
          </div>
        </motion.div>
      </div>
    </div>
  );
}
