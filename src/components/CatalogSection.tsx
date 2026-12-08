import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BIKE_MODELS, SITE_MEDIA, type BikeModelId } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  onSelectBike: (modelId: Exclude<BikeModelId, 'consult'>) => void;
}

export function CatalogSection({ onSelectBike }: CatalogSectionProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState<Record<string, 0 | 1>>({
    'wenbox-u2-pro': 0,
    'liming-u2-pro': 0,
  });

  const handleTogglePhoto = (bikeId: string, idx: 0 | 1) => {
    setActivePhotoIndex((prev) => ({ ...prev, [bikeId]: idx }));
  };

  return (
    <section id="catalog" className="py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs sm:text-sm text-[#A3E635] font-medium">
              Каталог моделей · 2 модели и более 25 велосипедов в наличии
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Электровелосипеды нашего парка
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md">
            Более 25 велосипедов в наличии в Краснодаре, и парк продолжает расширяться. Перед оформлением можно приехать и осмотреть технику.
          </p>
        </div>

        {/* Fleet Showcase Photo (photo_11) */}
        <div className="mb-8 lg:mb-10 relative rounded-2xl overflow-hidden border border-white/10 bg-[#121518] aspect-[16/9] sm:aspect-[21/9]">
          <ResilientImage
            src={SITE_MEDIA.fleetPark}
            alt="Электровелосипеды нашего парка в офисе Электро вело точка 161 в Краснодаре"
            fallbackLabel="Электровелосипеды нашего парка"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0D0E]/85 via-[#0B0D0E]/15 to-transparent pointer-events-none"
          />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="text-xs text-[#A3E635] font-medium">
                Краснодар · ул. 40-летия Победы, 37В
              </div>
              <div className="font-display text-base sm:text-xl font-bold text-white mt-0.5 tabular-nums">
                Более 25 велосипедов в наличии
              </div>
            </div>
            <div className="text-xs sm:text-sm text-zinc-300">
              Выдача после осмотра в офисе
            </div>
          </div>
        </div>

        {/* 2-Column Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {BIKE_MODELS.map((bike) => {
            const currentIdx = activePhotoIndex[bike.id] ?? 0;
            const displayedImage =
              currentIdx === 1 && bike.secondaryImage ? bike.secondaryImage : bike.image;

            return (
              <article
                key={bike.id}
                className="group rounded-2xl bg-[#121518] border border-white/10 hover:border-white/20 transition-colors duration-200 overflow-hidden flex flex-col"
              >
                {/* Photo Container */}
                <div className="relative aspect-[4/3] bg-[#161A1E] overflow-hidden">
                  <ResilientImage
                    src={displayedImage}
                    alt={bike.alt}
                    fallbackLabel={bike.name}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121518]/90 to-transparent pointer-events-none"
                  />

                  {/* Photo Switcher Tabs (only shown if secondaryImage exists) */}
                  {bike.secondaryImage && (
                    <div className="absolute bottom-3 left-4 flex items-center gap-1 p-1 rounded-lg bg-[#0B0D0E]/85 backdrop-blur-sm border border-white/10">
                      <button
                        type="button"
                        onClick={() => handleTogglePhoto(bike.id, 0)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          currentIdx === 0
                            ? 'bg-[#A3E635] text-[#0B0D0E]'
                            : 'text-zinc-300 hover:text-white'
                        }`}
                      >
                        Фото 1
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTogglePhoto(bike.id, 1)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          currentIdx === 1
                            ? 'bg-[#A3E635] text-[#0B0D0E]'
                            : 'text-zinc-300 hover:text-white'
                        }`}
                      >
                        Фото 2
                      </button>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <div className="text-xs text-zinc-400">{bike.tagline}</div>
                    <h3 className="font-display text-2xl font-bold text-white mt-1.5">
                      {bike.name}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mt-3">
                      {bike.description}
                    </p>

                    {/* Specifications */}
                    <div className="mt-5 pt-4 border-t border-white/10">
                      <div className="text-xs font-semibold text-zinc-300 mb-3">
                        Характеристики
                      </div>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-xs sm:text-sm">
                        {bike.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="flex items-baseline justify-between gap-2 py-1 border-b border-white/[0.05]"
                          >
                            <dt className="text-zinc-400 shrink-0">{spec.label}</dt>
                            <dd className="text-zinc-100 font-medium text-right tabular-nums">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  {/* Pricing Hairline Breakdown */}
                  <div className="pt-5 border-t border-white/10 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs text-zinc-400">Обычная аренда</div>
                        <div className="font-mono text-lg font-semibold text-white mt-0.5 tabular-nums">
                          {bike.rentPrice}
                        </div>
                        <div className="text-xs text-zinc-400 mt-0.5 tabular-nums">
                          {bike.depositNote}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-400">Аренда с выкупом</div>
                        <div className="font-mono text-sm sm:text-base font-semibold text-[#A3E635] mt-1 tabular-nums">
                          {bike.buyoutPrice}
                        </div>
                        <div className="text-xs text-zinc-400 mt-0.5">
                          Срок 6 месяцев
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectBike(bike.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0D0E] font-semibold text-sm sm:text-base transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
                    >
                      <span>Оформить заявку</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
