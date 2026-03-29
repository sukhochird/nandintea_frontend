import { Facebook, Instagram, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Brand + tagline */}
          <div className="space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt="Nandin Tea"
                width={140}
                height={44}
                className="h-12 md:h-14 w-auto max-w-[200px] object-contain object-left drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]"
              />
            </Link>
            <p className="text-white/75 text-sm leading-relaxed max-w-sm">
              Нандин бүхнийг бэлэглэе! Сонгодог болон онцгой цай, бэлгийн санаа — Nandin Tea.
            </p>
            <div className="flex gap-3 pt-1">
              <a
                href="https://www.instagram.com/nandintea"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/10 rounded-full hover:bg-white hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="size-5" />
              </a>
              <a
                href="https://www.facebook.com/Nandin.Tea.0417"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/10 rounded-full hover:bg-white hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="size-5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-12">
            <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Холбоо барих</h4>
            <ul className="space-y-5 text-sm text-white/80">
              <li className="flex gap-3">
                <MapPin className="size-5 shrink-0 mt-0.5 text-accent" />
                <p>
                  <span className="font-medium text-white">Дэлгүүр:</span>
                  <br />
                  <span className="text-white/80">Парк Од молл, 3 давхар</span>
                </p>
              </li>
              <li className="flex gap-3">
                <Phone className="size-5 shrink-0 mt-0.5 text-accent" />
                <div className="flex flex-col gap-1">
                  <a href="tel:99160655" className="hover:text-accent transition-colors">9916-0655</a>
                  <a href="tel:99998175" className="hover:text-accent transition-colors">9999-8175</a>
                </div>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-xs text-accent font-semibold uppercase tracking-wider mb-1">Цагийн хуваарь</p>
              <p className="text-sm font-medium text-white/90">Өдөр бүр 09:00 – 21:00</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-white/60 order-2 sm:order-1">
            © {new Date().getFullYear()} Nandin Tea. Бүх эрх хуулиар хамгаалагдсан.
          </p>
          <div className="flex items-center gap-3 order-1 sm:order-2">
            <span className="text-xs text-white/50 uppercase tracking-wider">Төлбөр:</span>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 bg-white/10 rounded-md text-xs font-medium text-white/90">QPay</span>
              <span className="px-3 py-1.5 bg-white/10 rounded-md text-xs font-medium text-white/90">SocialPay</span>
              <span className="px-3 py-1.5 bg-white/10 rounded-md text-xs font-medium text-white/90">Card</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
