'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
  Globe2,
  Sparkles,
  FileText,
  MessageCircle,
} from 'lucide-react';
import Hero from './Hero';
import ProductCard from './ProductCard';
import { RevealOnScroll, StaggerContainer, StaggerItem } from './MotionWrappers';
import {
  TEAM_SPORTS,
  APPAREL_AND_GEAR,
  COMPANY_INFO,
  SITE_IMAGES,
  buildWhatsAppUrl,
} from '@/lib/constants';
import { useApp } from './AppProvider';

const TRUST_ITEMS = [
  {
    icon: Layers,
    title: 'Custom Sportswear',
    desc: 'Jerseys, warm-ups, and training gear designed around your club colors and sport.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Fabric',
    desc: 'Pro-grade breathable knits, heavyweight fleece & reinforced flatlock seams.',
  },
  {
    icon: Globe2,
    title: 'Global Delivery',
    desc: 'Reliable express air freight shipping to clubs & academies worldwide.',
  },
  {
    icon: Sparkles,
    title: 'Personalized Team Kits',
    desc: 'Add club crests, player names, numbers, and sponsor details to your teamwear.',
  },
];

const HOME_BANNERS = [
  {
    image: SITE_IMAGES.homeBanners.jerseys,
    alt: 'Custom Fitera team jerseys with coordinated team colors',
  },
  {
    image: SITE_IMAGES.homeBanners.training,
    alt: 'Athletes training in custom Fitera teamwear',
  },
  {
    image: SITE_IMAGES.homeBanners.tracksuits,
    alt: 'Team wearing matching custom Fitera tracksuits',
  },
];

export default function HomeClient({ products = [] }) {
  const { openQuoteModal } = useApp();
  const [featuredTab, setFeaturedTab] = useState('All');
  const [activeBanner, setActiveBanner] = useState(0);
  const [bannerPaused, setBannerPaused] = useState(false);

  useEffect(() => {
    if (bannerPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveBanner((current) => (current + 1) % HOME_BANNERS.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [bannerPaused]);

  const showPreviousBanner = () => {
    setActiveBanner((current) =>
      current === 0 ? HOME_BANNERS.length - 1 : current - 1
    );
  };

  const showNextBanner = () => {
    setActiveBanner((current) => (current + 1) % HOME_BANNERS.length);
  };

  const filterTabs = ['All', 'Team Sports', 'Apparel & Gear'];

  const displayedProducts = useMemo(() => {
    const sportNames = new Set(TEAM_SPORTS.map((s) => s.name));
    const filtered = products.filter((p) => {
      if (featuredTab === 'Team Sports') return sportNames.has(p.category);
      if (featuredTab === 'Apparel & Gear') return !sportNames.has(p.category);
      return true;
    });
    return filtered.slice(0, 8);
  }, [products, featuredTab]);

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Trust Bar */}
      <section className="bg-[#0D0D0F] text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealOnScroll key={item.title} delay={idx * 0.06} y={14}>
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#E63946]/15 border border-[#E63946]/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#E63946]" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide text-white leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured Banner Carousel */}
      <section
        className="bg-[#F4F4F5] py-6 sm:py-8"
        onMouseEnter={() => setBannerPaused(true)}
        onMouseLeave={() => setBannerPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-[220px] sm:h-[300px] lg:h-[390px] rounded-2xl overflow-hidden bg-[#0D0D0F] border border-zinc-200 shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={HOME_BANNERS[activeBanner].image}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={HOME_BANNERS[activeBanner].image}
                  alt={HOME_BANNERS[activeBanner].alt}
                  fill
                  priority={activeBanner === 0}
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0F]/55 via-transparent to-[#0D0D0F]/20" />

            <button
              type="button"
              onClick={showPreviousBanner}
              aria-label="Previous banner"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0D0D0F]/75 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#E63946] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={showNextBanner}
              aria-label="Next banner"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0D0D0F]/75 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#E63946] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {HOME_BANNERS.map((banner, index) => (
                <button
                  type="button"
                  key={banner.image}
                  onClick={() => setActiveBanner(index)}
                  aria-label={`Show banner ${index + 1}`}
                  aria-current={activeBanner === index}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeBanner === index
                      ? 'w-8 bg-[#E63946]'
                      : 'w-2 bg-white/70 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Shop by Sport (All 7 Team Sports) */}
      <section id="shop-by-sport" className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                7 Core Disciplines
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-[#0D0D0F] leading-[0.95] mt-2">
                Shop By Sport
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D0D0F] hover:text-[#E63946] transition-colors"
            >
              View Full Catalog
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </RevealOnScroll>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM_SPORTS.map((sport, index) => (
              <StaggerItem
                key={sport.slug}
                className={`min-w-0 ${index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
              >
                <Link
                  href={`/products?category=${encodeURIComponent(sport.slug)}`}
                  className={`group relative block w-full min-w-0 rounded-2xl overflow-hidden bg-[#0D0D0F] border border-zinc-200 hover:border-[#E63946] transition-all duration-300 ${
                    index === 0 ? 'aspect-[3/4] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[300px]' : 'aspect-[3/4]'
                  }`}
                >
                  <Image
                    src={sport.image}
                    alt={`${sport.name} custom team jerseys and uniforms by Fitera Sports`}
                    fill
                    sizes={index === 0 ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 640px) 100vw, 25vw'}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/35 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-white/15 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest border border-white/15">
                      MOQ {sport.moq}
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#E63946]">
                      {sport.fitProfile}
                    </p>
                    <h3 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-white tracking-tight leading-none mt-1 flex min-w-0 items-center justify-between">
                      <span className="min-w-0 break-words">{sport.name}</span>
                      <span className="w-9 h-9 rounded-full bg-white/15 group-hover:bg-[#E63946] flex items-center justify-center transition-colors shrink-0 ml-2">
                        <ArrowRight className="w-4 h-4 text-white transform group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </h3>
                    <p className="text-xs text-zinc-300 mt-2 line-clamp-2 max-w-md">
                      {sport.tagline}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. Off-Field & Training Gear (4-Column Split Showcase) */}
      <section className="bg-[#F4F4F5] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                Apparel & Gear
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-[#0D0D0F] leading-[0.95] mt-2">
                Off-Field & Training Gear
              </h2>
            </div>
          </RevealOnScroll>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {APPAREL_AND_GEAR.map((item) => (
              <StaggerItem key={item.slug}>
                <Link
                  href={`/products?category=${encodeURIComponent(item.slug)}`}
                  className="group relative block rounded-2xl overflow-hidden aspect-[3/4] bg-[#0D0D0F] border border-zinc-200 hover:border-[#0D0D0F] shadow-xs hover:shadow-xl transition-all duration-300"
                >
                  <Image
                    src={item.image}
                    alt={`${item.name} custom sportswear and team gear by Fitera Sports`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/25 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E63946]">
                      {item.group}
                    </span>
                    <h3 className="font-heading text-3xl font-extrabold uppercase text-white leading-none mt-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-zinc-300 mt-2 line-clamp-2">{item.tagline}</p>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white group-hover:text-[#E63946] mt-3 transition-colors">
                      Shop {item.name}
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. Custom Team Orders Dark-Mode Banner */}
      <section className="relative bg-[#0D0D0F] text-white overflow-hidden py-24 lg:py-28">
        <Image
          src={SITE_IMAGES.customOrders}
          alt="Custom team jerseys and tracksuits showroom"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0F] via-[#0D0D0F]/85 to-[#0D0D0F]/55" />
        <div className="absolute inset-0 bg-athletic-grid opacity-50" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E63946]/15 border border-[#E63946]/40 px-4 py-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E63946]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E63946]">
                Direct From Factory Floor
              </span>
            </div>

            <h2 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.92]">
              Outfit Your Team – <br />
              <span className="text-[#E63946]">Custom Jerseys</span> & Tracksuits
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
              Send us your team crest, colors, and roster sizing. We create digital 3D mockups, performance-ready teamwear, embroidered crests, and dependable global delivery — built to your schedule.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => openQuoteModal()}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#E63946] hover:bg-[#c92d3a] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 shadow-[0_12px_32px_rgba(230,57,70,0.4)] transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Request Custom Quote
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hi ${COMPANY_INFO.name}! I'd like to discuss a custom team order with our club logo and colors.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg bg-white/10 hover:bg-[#25D366] text-white hover:text-[#0D0D0F] border border-white/25 hover:border-[#25D366] font-bold text-sm uppercase tracking-wider px-8 py-4 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. Featured / Latest Products (Dynamic from MongoDB) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <RevealOnScroll>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                Latest Releases
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-[#0D0D0F] leading-[0.95] mt-2">
                Featured Teamwear
              </h2>
            </RevealOnScroll>

            {/* Sliding layoutId Filter Pills */}
            <div className="inline-flex items-center gap-1 rounded-xl bg-[#F4F4F5] p-1.5 self-start md:self-auto">
              {filterTabs.map((tab) => {
                const isActive = featuredTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setFeaturedTab(tab)}
                    className={`relative px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      isActive ? 'text-white' : 'text-zinc-600 hover:text-[#0D0D0F]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="homeFeaturedPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#0D0D0F] rounded-lg"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {displayedProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-[#F4F4F5] py-16 text-center">
              <p className="font-heading text-2xl font-bold uppercase text-zinc-700">
                No products found in this collection yet.
              </p>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 mt-4 text-xs font-bold uppercase tracking-widest text-[#E63946] hover:underline"
              >
                Add Products in Admin Dashboard <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#0D0D0F] hover:bg-[#E63946] text-white font-bold text-xs uppercase tracking-widest px-8 py-4 transition-colors"
            >
              Browse All {products.length} Products
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. About / Craftsmanship Section */}
      <section id="about" className="bg-[#F4F4F5] py-20 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <RevealOnScroll className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                About {COMPANY_INFO.name}
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#0D0D0F] leading-[0.95]">
                Engineered For Clubs That Refuse Average.
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                From local Sunday leagues to international academies, Fitera Sports creates performance sportswear with careful stitch work, athletic pattern grading, custom colors, and clear club branding.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-3">
                <div className="rounded-xl bg-white border border-zinc-200 p-4">
                  <p className="font-heading text-3xl font-extrabold text-[#0D0D0F]">10+</p>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mt-1">
                    Min Team Order
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-zinc-200 p-4">
                  <p className="font-heading text-3xl font-extrabold text-[#E63946]">7–14D</p>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mt-1">
                    Production Time
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-zinc-200 p-4">
                  <p className="font-heading text-3xl font-extrabold text-[#0D0D0F]">50+</p>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mt-1">
                    Countries Served
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.12} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#0D0D0F]">
                  <Image
                    src={SITE_IMAGES.products.football}
                    alt="Custom American football padded jersey by Fitera Sports"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#0D0D0F] mt-8">
                  <Image
                    src={SITE_IMAGES.gear.tracksuit}
                    alt="Custom team tracksuit by Fitera Sports"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}
