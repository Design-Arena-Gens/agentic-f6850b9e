"use client";

import Link from "next/link";
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-accent">OWH</span> STUDIO
            </h3>
            <p className="text-gray-400 mb-6">
              Studio profesional de producție film, video și emisiuni TV din România.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Link-uri Rapide</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/filme" className="text-gray-400 hover:text-accent transition-colors">
                  Filme
                </Link>
              </li>
              <li>
                <Link href="/productie-video" className="text-gray-400 hover:text-accent transition-colors">
                  Producție Video
                </Link>
              </li>
              <li>
                <Link href="/emisiuni" className="text-gray-400 hover:text-accent transition-colors">
                  Emisiuni
                </Link>
              </li>
              <li>
                <Link href="/rental" className="text-gray-400 hover:text-accent transition-colors">
                  Rental
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4">Servicii</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/productie-video" className="text-gray-400 hover:text-accent transition-colors">
                  Producție Cinematografică
                </Link>
              </li>
              <li>
                <Link href="/productie-video" className="text-gray-400 hover:text-accent transition-colors">
                  Video Comercial
                </Link>
              </li>
              <li>
                <Link href="/emisiuni" className="text-gray-400 hover:text-accent transition-colors">
                  Emisiuni TV
                </Link>
              </li>
              <li>
                <Link href="/rental" className="text-gray-400 hover:text-accent transition-colors">
                  Rental Echipamente
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin size={20} className="text-accent mt-1 flex-shrink-0" />
                <span>Str. Cinematografiei nr. 1, București, România</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone size={20} className="text-accent flex-shrink-0" />
                <span>+40 721 234 567</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail size={20} className="text-accent flex-shrink-0" />
                <span>contact@owhstudio.ro</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-500 text-sm">
            © 2024 OWH Studio. Toate drepturile rezervate.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link href="/despre" className="text-gray-500 hover:text-accent transition-colors">
              Despre Noi
            </Link>
            <Link href="/contacte" className="text-gray-500 hover:text-accent transition-colors">
              Contact
            </Link>
            <Link href="/cronograf" className="text-gray-500 hover:text-accent transition-colors">
              Cronograf
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
