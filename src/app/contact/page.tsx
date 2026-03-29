'use client';

import Link from 'next/link';
import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header Banner */}
      <div className="bg-secondary/30 py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
          >
            Холбоо барих
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex items-center justify-center gap-2 text-sm text-gray-500"
          >
            <Link href="/" className="hover:text-accent">Нүүр</Link>
            <span>/</span>
            <span>Холбоо барих</span>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 mt-12 md:mt-20">
        <div className="max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="h-64 overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1200&q=80" 
                alt="Nandin Tea цайны дэлгүүр" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
                Nandin Tea
              </div>
            </div>
            <div className="p-8 space-y-6">
              <h3 className="text-2xl font-serif font-bold">Цайны дэлгүүр</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Нандин бүхнийг бэлэглэе! Парк Од моллын 3 давхарт бидэнтэй уулзаарай.
              </p>
              
              <div className="space-y-4 text-gray-600">
                <div className="flex items-start gap-3">
                  <MapPin className="size-5 text-accent shrink-0 mt-1" />
                  <p className="leading-relaxed">
                    Парк Од молл, 3 давхар
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <Phone className="size-5 text-accent shrink-0 mt-1" />
                  <div className="flex flex-col">
                    <a href="tel:99160655" className="hover:text-accent transition-colors">9916-0655</a>
                    <a href="tel:99998175" className="hover:text-accent transition-colors">9999-8175</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="size-5 text-accent shrink-0 mt-1" />
                  <p>Өдөр бүр: 09:00 – 21:00 (тохируулан өөрчлөгдөж болно)</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-50 rounded-2xl p-8 mb-20 text-center"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-full text-accent shadow-sm">
                <Instagram className="size-5" />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500 uppercase font-bold tracking-wide">Instagram</p>
                <a href="https://www.instagram.com/nandintea" target="_blank" rel="noopener noreferrer" className="font-medium hover:text-accent transition-colors">@nandintea</a>
              </div>
            </div>
            
            <div className="w-px h-10 bg-gray-200 hidden md:block" />

            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-full text-accent shadow-sm">
                <Facebook className="size-5" />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500 uppercase font-bold tracking-wide">Facebook</p>
                <a href="https://www.facebook.com/Nandin.Tea.0417" target="_blank" rel="noopener noreferrer" className="font-medium hover:text-accent transition-colors">Nandin.Tea.0417</a>
              </div>
            </div>
            
            <div className="w-px h-10 bg-gray-200 hidden md:block" />

            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-full text-accent shadow-sm">
                <Phone className="size-5" />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500 uppercase font-bold tracking-wide">Утас</p>
                <p className="font-medium">9916-0655, 9999-8175</p>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-2xl font-serif font-bold mb-4">Байршил</h2>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 h-[400px] md:h-[480px] relative bg-gray-100">
            <iframe
              title="Nandin Tea — Парк Од молл ойролцоо"
              src="https://www.openstreetmap.org/export/embed.html?bbox=106.918%2C47.902%2C106.948%2C47.916&layer=mapnik&marker=47.9085%2C106.9338"
              className="w-full h-full border-0 block"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <div className="bg-white/95 backdrop-blur-sm p-3 rounded-xl shadow-lg max-w-xs">
                <p className="font-bold text-sm text-gray-900">Nandin Tea</p>
                <p className="text-xs text-gray-600">Парк Од молл, 3 давхар</p>
              </div>
              <a
                href="https://www.google.com/maps/search/Park+Ord+Mall+Ulaanbaatar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium text-gray-800 hover:bg-accent hover:text-white transition-colors"
              >
                <MapPin className="size-4" />
                Google Maps дээр нээх
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
