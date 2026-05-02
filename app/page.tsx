import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { Suspense } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FeaturedPropertiesSection from '@/features/properties/FeaturedPropertiesSection';
import StatsSection from '@/features/properties/StatsSection';
import { Building2, MapPin, TrendingUp, Shield, Star, ArrowRight, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Regie Cañete Real Estate | Premium Properties in Pampanga',
  description: 'Find your dream home or investment property in Angeles City and Pampanga with trusted real estate agent Regie Cañete.',
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=80"
              alt="Premium properties in Pampanga Philippines"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-950/90 via-brand-900/75 to-brand-800/50" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20 lg:pt-36">
            <div className="max-w-3xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium px-4 py-2 rounded-full mb-8 animate-fade-up opacity-0" style={{ animationFillMode: 'forwards' }}>
                <Star size={14} className="text-gold-400 fill-gold-400" />
                Trusted Real Estate in Pampanga
              </div>

              <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 animate-fade-up opacity-0 animate-delay-100" style={{ animationFillMode: 'forwards' }}>
                Find Your
                <br />
                <span className="text-gold-400">Dream Home</span>
                <br />
                in Pampanga
              </h1>

              <p className="text-white/75 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl animate-fade-up opacity-0 animate-delay-200" style={{ animationFillMode: 'forwards' }}>
                Discover premium houses, lots, and land for sale in Angeles City and surrounding areas. 
                Your trusted partner — <strong className="text-white/90 font-semibold">Regie Cañete</strong>.
              </p>

              <div className="flex flex-wrap gap-4 animate-fade-up opacity-0 animate-delay-300" style={{ animationFillMode: 'forwards' }}>
                <Link href="/properties" className="btn-primary text-base py-4 px-8">
                  View All Properties
                  <ArrowRight size={18} className="ml-2 inline" />
                </Link>
                <Link
                  href="/contact"
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200"
                >
                  <Phone size={18} />
                  Contact Agent
                </Link>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-6 mt-14 animate-fade-up opacity-0 animate-delay-400" style={{ animationFillMode: 'forwards' }}>
                {[
                  { label: 'Properties Listed', value: '100+' },
                  { label: 'Happy Clients', value: '200+' },
                  { label: 'Years Experience', value: '10+' },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center sm:text-left">
                    <div className="font-heading text-3xl sm:text-4xl font-bold text-white">{value}</div>
                    <div className="text-white/60 text-sm mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-1.5">
              <div className="w-1.5 h-3 bg-white/60 rounded-full animate-fade-in" />
            </div>
          </div>
        </section>

        {/* Search / Quick Filter Bar */}
        <section className="bg-white shadow-lg relative z-10 -mt-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { href: '/properties?type=house', icon: Building2, label: 'House & Lot', desc: 'Ready to move in' },
                { href: '/properties?type=land', icon: MapPin, label: 'Land / Lot', desc: 'Prime locations' },
                { href: '/properties?listingType=for_sale', icon: TrendingUp, label: 'For Sale', desc: 'Best deals' },
                { href: '/properties?isFeatured=true', icon: Star, label: 'Featured', desc: 'Handpicked picks' },
              ].map(({ href, icon: Icon, label, desc }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-3 p-4 rounded-xl border border-neutral-100 hover:border-brand-200 hover:bg-brand-50 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-50 group-hover:bg-brand-100 flex items-center justify-center shrink-0 transition-colors">
                    <Icon size={18} className="text-brand-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-neutral-900">{label}</div>
                    <div className="text-xs text-neutral-500">{desc}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Properties */}
        <section className="py-20 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="text-brand-600 font-semibold text-sm tracking-widest uppercase mb-3">
                  ★ Handpicked
                </div>
                <h2 className="section-title">Featured Properties</h2>
                <p className="section-subtitle">Premium listings selected just for you</p>
              </div>
              <Link href="/properties?isFeatured=true" className="hidden sm:flex items-center gap-2 text-brand-600 font-semibold hover:gap-3 transition-all text-sm">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <Suspense fallback={<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{[...Array(6)].map((_, i) => <div key={i} className="card aspect-[4/3] shimmer" />)}</div>}>
              <FeaturedPropertiesSection />
            </Suspense>
            <div className="text-center mt-10 sm:hidden">
              <Link href="/properties" className="btn-secondary">
                View All Properties
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Regie */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="text-brand-600 font-semibold text-sm tracking-widest uppercase mb-3">Why Choose Us</div>
                <h2 className="section-title mb-6">Your Trusted Real Estate Partner</h2>
                <p className="text-neutral-600 leading-relaxed mb-8">
                  With over a decade of experience in Pampanga real estate, Regie Cañete delivers 
                  personalized service, market expertise, and unwavering commitment to helping you 
                  find the perfect property at the right price.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: Shield, title: 'Trusted & Verified', desc: 'All listings verified and legally clear' },
                    { icon: MapPin, title: 'Local Expertise', desc: 'Deep knowledge of Pampanga markets' },
                    { icon: TrendingUp, title: 'Best Value', desc: 'Competitive prices and fair deals' },
                    { icon: Star, title: 'Premium Service', desc: 'Dedicated support from inquiry to move-in' },
                  ].map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="flex items-start gap-3 p-4 rounded-xl bg-neutral-50 hover:bg-brand-50 transition-colors">
                      <div className="w-9 h-9 rounded-lg bg-brand-100 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={16} className="text-brand-700" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-neutral-900">{title}</div>
                        <div className="text-xs text-neutral-500 mt-0.5">{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex gap-4">
                  <Link href="/properties" className="btn-primary">
                    Browse Properties
                  </Link>
                  <Link href="/contact" className="btn-secondary">
                    Get in Touch
                  </Link>
                </div>
              </div>

              {/* Agent photo */}
              <div className="relative">
                <div className="relative w-full max-w-sm mx-auto lg:mx-0 lg:ml-auto">
                  <div className="absolute -inset-4 bg-gradient-to-br from-brand-100 to-brand-200 rounded-3xl -z-10" />
                  <Image
                    src="/agent-photo.jpg"
                    alt="Regie Cañete - Real Estate Agent"
                    width={480}
                    height={600}
                    className="rounded-2xl object-cover w-full shadow-2xl"
                    onError={(e) => {
                      // fallback to a gradient placeholder
                      const el = e.target as HTMLImageElement;
                      el.style.display = 'none';
                    }}
                  />
                  {/* Fallback card */}
                  <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 w-full aspect-[4/5] flex flex-col items-center justify-center text-white shadow-2xl">
                    <div className="w-28 h-28 rounded-full bg-white/20 flex items-center justify-center mb-4">
                      <span className="font-heading text-5xl font-bold">RC</span>
                    </div>
                    <div className="font-heading text-2xl font-bold">Regie Cañete</div>
                    <div className="text-white/70 text-sm mt-1">Licensed Real Estate Agent</div>
                    <div className="text-white/50 text-xs mt-0.5">Angeles City, Pampanga</div>
                  </div>
                  {/* Floating card */}
                  <div className="absolute -bottom-6 -left-6 glass shadow-xl rounded-2xl p-4 w-44">
                    <div className="text-xs text-neutral-500 mb-1">Client Satisfaction</div>
                    <div className="font-heading font-bold text-2xl text-brand-700">98%</div>
                    <div className="flex gap-0.5 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={13} className="text-gold-400 fill-gold-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-brand-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Suspense fallback={null}>
              <StatsSection />
            </Suspense>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-neutral-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="section-title mb-4">Ready to Find Your Perfect Property?</h2>
            <p className="section-subtitle mb-10">
              Contact Regie Cañete today — whether buying, selling, or just exploring. 
              Expert guidance every step of the way.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/properties" className="btn-primary text-base py-4 px-8">
                Browse Listings
              </Link>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '639XXXXXXXXX'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20c05c] text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-base"
              >
                <Building2 size={18} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
