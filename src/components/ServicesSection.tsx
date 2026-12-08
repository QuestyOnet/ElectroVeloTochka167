import { ArrowUpRight } from 'lucide-react';
import {
  PARTS_GALLERY,
  SERVICES,
  buildWhatsAppUrl,
  type ServiceTariffId,
} from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onRequestService: (tariffId: ServiceTariffId) => void;
}

export function ServicesSection({ onRequestService }: ServicesSectionProps) {
  return (
    <section id="services" className="py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs sm:text-sm text-[#A3E635] font-medium">
              Дополнительные направления
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Ремонт, продажа, запчасти и подбор
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md">
            Работаем не только как прокат - обслуживаем электровелосипеды в собственной мастерской и держим запчасти в наличии.
          </p>
        </div>

        {/* 4 Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="rounded-2xl bg-[#121518] border border-white/10 hover:border-white/20 transition-colors duration-200 overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="sm:w-48 lg:w-52 shrink-0 aspect-[16/10] sm:aspect-auto bg-[#161A1E] overflow-hidden">
                <ResilientImage
                  src={service.image}
                  alt={service.alt}
                  fallbackLabel={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="font-mono text-xs text-[#A3E635] tabular-nums">
                    {service.number}
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mt-1">
                    {service.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mt-2">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onRequestService(service.targetTariff)}
                    className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {service.actionLabel}
                  </button>
                  <a
                    href={buildWhatsAppUrl(service.whatsappTopic)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#A3E635] hover:text-[#BEF264] transition-colors whitespace-nowrap"
                  >
                    <span>Написать в WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Real Parts & Workshop Photo Strip */}
        <div className="mt-10 pt-10 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Запчасти и комплектующие в наличии в офисе
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Если нужной запчасти не окажется в наличии, её можно оформить под заказ.{' '}
                <a
                  href={buildWhatsAppUrl('Здравствуйте! Хочу заказать запчасть для электровелосипеда.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A3E635] hover:text-[#BEF264] font-medium underline underline-offset-4 transition-colors"
                >
                  Уточнить и заказать в WhatsApp
                </a>
              </p>
            </div>
            <span className="text-xs sm:text-sm text-zinc-400 shrink-0">
              Ул. 40-летия Победы, 37В
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PARTS_GALLERY.map((item) => (
              <div
                key={item.title}
                className="rounded-xl overflow-hidden bg-[#121518] border border-white/10"
              >
                <div className="aspect-[4/3] bg-[#161A1E] overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <div className="text-xs sm:text-sm font-medium text-zinc-200">
                    {item.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
