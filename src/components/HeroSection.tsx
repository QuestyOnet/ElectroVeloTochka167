import { ArrowRight, PhoneCall } from 'lucide-react';
import { ADVANTAGES, BUSINESS_INFO, SITE_MEDIA } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onChooseBike: () => void;
  onContact: () => void;
}

export function HeroSection({ onChooseBike, onContact }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Split Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-zinc-400">
                <span className="text-[#A3E635] font-medium">{BUSINESS_INFO.city}</span>
                <span aria-hidden="true">·</span>
                <span>{BUSINESS_INFO.addressDetail}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Более 25 велосипедов в наличии</span>
              </div>

              <h1 className="font-display text-[clamp(2.15rem,4.1vw,3.6rem)] font-extrabold leading-[1.08] tracking-tight text-white">
                Аренда и выкуп электровелосипедов в Краснодаре
              </h1>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
                Более 25 велосипедов в наличии - Wenbox U2 Pro и Liming U2 Pro. Аренда от 4 000 ₽ в неделю, аренда с выкупом на 6 месяцев, продажа запчастей для U2 Pro и ремонт в собственной мастерской. Прозрачные условия и помощь при поломках.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onChooseBike}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0D0E] font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D0E]"
                >
                  <span>Выбрать велосипед</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onContact}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 bg-[#14171A] hover:bg-[#1C2024] hover:border-white/25 text-white font-medium text-sm sm:text-base transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
                >
                  <PhoneCall className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
                  <span>Связаться</span>
                </button>
              </div>
            </div>

            {/* Key Numbers Strip */}
            <div className="grid grid-cols-3 gap-4 pt-8 mt-8 border-t border-white/10">
              <div>
                <div className="font-mono text-lg sm:text-xl font-semibold text-white tabular-nums">
                  4 000 ₽
                </div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">аренда за неделю</div>
              </div>
              <div>
                <div className="font-mono text-lg sm:text-xl font-semibold text-white tabular-nums">
                  3 000 ₽
                </div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">залог при аренде</div>
              </div>
              <div>
                <div className="font-mono text-lg sm:text-xl font-semibold text-white tabular-nums">
                  6 мес
                </div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">срок выкупа</div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Bike Visual */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/10 bg-[#14171A] min-h-[300px] sm:min-h-[380px] lg:min-h-[460px]">
            <ResilientImage
              src={SITE_MEDIA.heroBike}
              alt="Электровелосипед в наличии в офисе Электро вело точка 161 в Краснодаре"
              loading="eager"
              fallbackLabel="Электровелосипеды в Краснодаре"
              className="w-full h-full lg:absolute lg:inset-0 object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0D0E]/90 via-[#0B0D0E]/20 to-transparent pointer-events-none"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
              <div>
                <div className="text-xs text-zinc-300">
                  В наличии в офисе · Краснодар
                </div>
                <div className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                  Wenbox U2 Pro и Liming U2 Pro
                </div>
              </div>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="hidden sm:inline-flex items-center text-xs font-mono font-medium text-[#A3E635] hover:text-[#BEF264] transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Section 3: Advantages Row (4 columns full-width below hero split) */}
        <div
          id="advantages"
          className="mt-12 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {ADVANTAGES.map((item) => (
            <article
              key={item.number}
              className="p-5 rounded-xl bg-[#121518] border border-white/[0.08] hover:border-white/20 transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-xs font-semibold text-[#A3E635] tabular-nums">
                  {item.number}
                </div>
                <h2 className="font-display text-lg font-bold text-white mt-2">
                  {item.title}
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed mt-2">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
