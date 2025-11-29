"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function ContactePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Mulțumim! Vă vom contacta în curând.");
  };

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
            Hai să <span className="text-accent">discutăm</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Suntem aici să răspundem la întrebările tale și să transformăm ideile în realitate
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass p-8 rounded-3xl">
              <h2 className="text-3xl font-bold mb-6">Trimite-ne un Mesaj</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Nume Complet *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-accent focus:outline-none transition-colors"
                    placeholder="Ion Popescu"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-accent focus:outline-none transition-colors"
                    placeholder="ion@exemplu.ro"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Telefon</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-accent focus:outline-none transition-colors"
                    placeholder="+40 721 234 567"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Serviciu de Interes *</label>
                  <select
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-accent focus:outline-none transition-colors"
                  >
                    <option value="">Selectează un serviciu</option>
                    <option value="film">Producție Film</option>
                    <option value="video">Producție Video</option>
                    <option value="tv">Emisiuni TV</option>
                    <option value="rental">Rental Echipamente</option>
                    <option value="bilete">Bilete Cinema</option>
                    <option value="altele">Altele</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Mesaj *</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-accent focus:outline-none transition-colors resize-none"
                    placeholder="Spune-ne despre proiectul tău..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-accent hover:bg-accent/80 text-white rounded-full font-semibold transition-all flex items-center justify-center gap-2 transform hover:scale-105"
                >
                  <Send size={20} />
                  Trimite Mesajul
                </button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            <div className="glass p-8 rounded-3xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Telefon</h3>
                  <p className="text-gray-300">+40 721 234 567</p>
                  <p className="text-gray-300">+40 721 234 568</p>
                  <p className="text-sm text-gray-500 mt-2">Luni - Vineri: 09:00 - 18:00</p>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Email</h3>
                  <p className="text-gray-300">contact@owhstudio.ro</p>
                  <p className="text-gray-300">productie@owhstudio.ro</p>
                  <p className="text-sm text-gray-500 mt-2">Răspundem în 24h</p>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Adresă</h3>
                  <p className="text-gray-300">
                    Strada Cinematografiei nr. 1<br />
                    București, 010101<br />
                    România
                  </p>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Program</h3>
                  <div className="space-y-2 text-gray-300">
                    <div className="flex justify-between">
                      <span>Luni - Vineri:</span>
                      <span className="font-semibold">09:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sâmbătă:</span>
                      <span className="font-semibold">10:00 - 14:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duminică:</span>
                      <span className="font-semibold">Închis</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl overflow-hidden"
        >
          <div className="aspect-video bg-gradient-to-br from-accent/10 to-transparent flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-20 h-20 text-accent mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Vizitează-ne</h3>
              <p className="text-gray-400">Str. Cinematografiei nr. 1, București</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
