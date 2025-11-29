"use client";

import { motion } from "framer-motion";
import { Camera, Mic, Lightbulb, Monitor, Aperture, Settings } from "lucide-react";
import Link from "next/link";

const equipment = [
  {
    category: "Camere Video",
    icon: Camera,
    items: [
      { name: "Sony FX6", price: "500 RON/zi", specs: "Full Frame, 4K 120fps" },
      { name: "ARRI Alexa Mini", price: "1200 RON/zi", specs: "Cinema Camera, RAW" },
      { name: "Canon C300 Mark III", price: "600 RON/zi", specs: "4K 120fps, Dual Pixel AF" },
      { name: "RED Komodo 6K", price: "900 RON/zi", specs: "6K RAW, Compact Cinema" },
      { name: "Blackmagic URSA Mini Pro", price: "450 RON/zi", specs: "4.6K, Dual Native ISO" },
    ],
  },
  {
    category: "Obiective",
    icon: Aperture,
    items: [
      { name: "Zeiss CP.3", price: "300 RON/zi", specs: "Set complet 21-100mm" },
      { name: "Canon CN-E", price: "250 RON/zi", specs: "14-135mm Cinema Zoom" },
      { name: "Sigma Art Series", price: "150 RON/zi", specs: "Set 24-105mm" },
      { name: "Cooke S4/i", price: "500 RON/zi", specs: "Prime Lenses Set" },
    ],
  },
  {
    category: "Lumini",
    icon: Lightbulb,
    items: [
      { name: "ARRI SkyPanel S60", price: "200 RON/zi", specs: "LED Panel, Color Tunable" },
      { name: "Aputure 600D Pro", price: "180 RON/zi", specs: "Daylight LED" },
      { name: "Kino Flo Diva-Lite", price: "120 RON/zi", specs: "Fluorescent Panel" },
      { name: "Dedolight Kit", price: "150 RON/zi", specs: "3-Light Kit" },
    ],
  },
  {
    category: "Audio",
    icon: Mic,
    items: [
      { name: "Sound Devices 833", price: "250 RON/zi", specs: "12-Track Mixer/Recorder" },
      { name: "Sennheiser MKH 416", price: "100 RON/zi", specs: "Shotgun Microphone" },
      { name: "Zoom F8n Pro", price: "150 RON/zi", specs: "8-Track Field Recorder" },
      { name: "Wireless Mic Set", price: "120 RON/zi", specs: "2x Lavalier + Receiver" },
    ],
  },
  {
    category: "Stabilizare",
    icon: Settings,
    items: [
      { name: "DJI Ronin 2", price: "300 RON/zi", specs: "3-Axis Gimbal, Pro" },
      { name: "DJI RS 3 Pro", price: "150 RON/zi", specs: "Gimbal, până la 4.5kg" },
      { name: "Steadicam", price: "400 RON/zi", specs: "Professional Rig" },
      { name: "Slider Motorized", price: "120 RON/zi", specs: "1.2m Carbon Fiber" },
    ],
  },
  {
    category: "Monitoare",
    icon: Monitor,
    items: [
      { name: "SmallHD 1703 HDR", price: "180 RON/zi", specs: "17'' Production Monitor" },
      { name: "Atomos Shogun 7", price: "150 RON/zi", specs: "7'' HDR Pro Monitor" },
      { name: "Blackmagic Video Assist", price: "100 RON/zi", specs: "5'' Recording Monitor" },
    ],
  },
];

export default function RentalPage() {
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
            Rental <span className="text-accent">Echipamente</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Echipamente profesionale de producție film și video pentru proiectul tău
          </p>
          <Link
            href="/contacte"
            className="inline-block px-8 py-4 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold transition-all transform hover:scale-105"
          >
            Solicită Ofertă
          </Link>
        </motion.div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass p-6 rounded-2xl text-center"
          >
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Camera className="text-accent" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Echipamente Premium</h3>
            <p className="text-gray-400">Cinema camera și accesorii de cea mai înaltă calitate</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass p-6 rounded-2xl text-center"
          >
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Settings className="text-accent" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Suport Tehnic</h3>
            <p className="text-gray-400">Asistență tehnică pe toată durata închirierii</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass p-6 rounded-2xl text-center"
          >
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lightbulb className="text-accent" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Prețuri Flexibile</h3>
            <p className="text-gray-400">Reduceri pentru închirieri pe termen lung</p>
          </motion.div>
        </div>

        {/* Equipment Categories */}
        <div className="space-y-16">
          {equipment.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                  <category.icon className="text-accent" size={24} />
                </div>
                <h2 className="text-3xl font-bold">{category.category}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: itemIndex * 0.05 }}
                    className="glass p-6 rounded-2xl hover:bg-white/10 transition-all group"
                  >
                    <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">{item.specs}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-accent">{item.price}</span>
                      <Link
                        href="/contacte"
                        className="px-4 py-2 bg-accent/20 hover:bg-accent text-sm font-semibold rounded-full transition-all"
                      >
                        Rezervă
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 glass p-12 rounded-3xl text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Nu găsești ce cauți?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Avem și alte echipamente disponibile. Contactează-ne pentru oferte personalizate și pachete complete.
          </p>
          <Link
            href="/contacte"
            className="inline-block px-10 py-5 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold text-lg transition-all transform hover:scale-105"
          >
            Contactează-ne Acum
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
