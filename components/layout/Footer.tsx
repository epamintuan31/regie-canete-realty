'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Facebook, MessageCircle, Building2, Heart } from 'lucide-react';

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '639XXXXXXXXX';
const MESSENGER = process.env.NEXT_PUBLIC_MESSENGER_USERNAME || 'regiecanete';
const AGENT_PHONE = process.env.NEXT_PUBLIC_AGENT_PHONE || '+63 9XX XXX XXXX';
const AGENT_EMAIL = process.env.NEXT_PUBLIC_AGENT_EMAIL || 'regie@regiecanete.com';
const AGENT_LOCATION = process.env.NEXT_PUBLIC_AGENT_LOCATION || 'Angeles City, Pampanga';

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-brand-600 flex items-center justify-center">
                <span className="text-white font-heading font-bold text-xl">R</span>
              </div>
              <div>
                <div className="font-heading font-bold text-xl">Regie Cañete</div>
                <div className="text-xs text-brand-300 tracking-widest uppercase">Real Estate</div>
              </div>
            </div>
            <p className="text-brand-200 text-sm leading-relaxed max-w-sm">
              Your trusted real estate partner in Angeles City and Pampanga. 
              Finding you the perfect property — house, lot, or land — with dedication and integrity.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/40 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} className="text-[#25D366]" />
              </a>
              <a
                href={`https://m.me/${MESSENGER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#0084FF]/20 hover:bg-[#0084FF]/40 flex items-center justify-center transition-colors"
                aria-label="Messenger"
              >
                <Facebook size={18} className="text-[#0084FF]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-base mb-5 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/properties', label: 'All Properties' },
                { href: '/properties?type=house', label: 'Houses & Lots' },
                { href: '/properties?type=land', label: 'Land & Lots' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/favorites', label: 'Saved Properties' },
                { href: '/contact', label: 'Contact Us' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-brand-300 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-base mb-5 text-white">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold-400 mt-0.5 shrink-0" />
                <span className="text-brand-300 text-sm">{AGENT_LOCATION}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold-400 shrink-0" />
                <a href={`tel:${AGENT_PHONE}`} className="text-brand-300 hover:text-white text-sm transition-colors">
                  {AGENT_PHONE}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold-400 shrink-0" />
                <a href={`mailto:${AGENT_EMAIL}`} className="text-brand-300 hover:text-white text-sm transition-colors">
                  {AGENT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-brand-400 text-sm">
            © {new Date().getFullYear()} Regie Cañete Real Estate. All rights reserved.
          </p>
          <p className="text-brand-500 text-xs flex items-center gap-1.5">
            Made with <Heart size={12} className="text-rose-400 fill-rose-400" /> in Philippines
          </p>
        </div>
      </div>
    </footer>
  );
}
