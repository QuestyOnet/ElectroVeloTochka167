import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, SITE_MEDIA, buildWhatsAppUrl } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

export function ContactsSection() {
  const [viewMode, setViewMode] = useState<'map' | 'photo'>('map');
  const [copiedMax, setCopiedMax] = useState(false);

  const handleCopyMaxPhone = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.phoneDisplay);
      setCopiedMax(true);
      window.setTimeout(() => setCopiedMax(false), 2500);
    } catch {
      // Fallback ignored; user still sees number directly
    }
  };

  return (
    <section id="contacts" className="py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs sm:text-sm text-[#A3E635] font-medium">
              Контакты в Краснодаре
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Приезжайте на осмотр или свяжитесь с нами
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md">
            Офис и мастерская расположены на территории бизнес-парка. По предварительной договорённости возможны встречи вне графика.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Contact Info Cards */}
          <div className="lg:col-span-5 rounded-2xl bg-[#121518] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#A3E635] shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400">Телефон</div>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-mono text-lg sm:text-xl font-bold text-white hover:text-[#A3E635] transition-colors tabular-nums block mt-0.5"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Messengers: WhatsApp & MAX */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#A3E635] shrink-0">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="space-y-2.5 flex-1">
                  <div className="text-xs text-zinc-400">Мессенджеры</div>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        'Здравствуйте! Хочу уточнить условия аренды электровелосипеда.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0D0E] text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Написать в WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={BUSINESS_INFO.maxWebUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleCopyMaxPhone}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/15 bg-[#0B0D0E] hover:bg-white/5 text-white text-sm font-medium transition-colors whitespace-nowrap"
                    >
                      <span>MAX</span>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span>MAX доступен по номеру {BUSINESS_INFO.maxPhoneDisplay}</span>
                    <button
                      type="button"
                      onClick={handleCopyMaxPhone}
                      className="inline-flex items-center gap-1 text-[#A3E635] hover:text-[#BEF264] cursor-pointer"
                    >
                      {copiedMax ? (
                        <>
                          <Check className="w-3 h-3" aria-hidden="true" />
                          <span>Номер скопирован</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Скопировать номер</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#A3E635] shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400">Адрес точки</div>
                  <div className="text-base font-semibold text-white mt-0.5">
                    {BUSINESS_INFO.address}
                  </div>
                  <div className="text-sm text-zinc-400">
                    {BUSINESS_INFO.addressDetail}
                  </div>
                </div>
              </div>

              {/* Schedule */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#A3E635] shrink-0">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-zinc-400">График работы</div>
                  <div className="text-sm sm:text-base font-medium text-white tabular-nums">
                    {BUSINESS_INFO.scheduleMain}
                  </div>
                  <div className="text-sm text-zinc-400">
                    {BUSINESS_INFO.scheduleSunday}
                  </div>
                  <div className="text-xs text-zinc-400 pt-1">
                    {BUSINESS_INFO.scheduleNote}
                  </div>
                </div>
              </div>
            </div>

            {/* Route Links */}
            <div className="pt-5 border-t border-white/10 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.yandexMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>Яндекс Карты</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.twoGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>Открыть в 2ГИС</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Map + Showroom Photo Switcher */}
          <div className="lg:col-span-7 rounded-2xl bg-[#121518] border border-white/10 overflow-hidden flex flex-col min-h-[380px] lg:min-h-[460px]">
            <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#14171A]">
              <div className="text-xs sm:text-sm text-zinc-300 font-medium truncate">
                {BUSINESS_INFO.address} · {BUSINESS_INFO.addressDetail}
              </div>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0B0D0E] border border-white/10 shrink-0">
                <button
                  type="button"
                  onClick={() => setViewMode('map')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'map'
                      ? 'bg-[#A3E635] text-[#0B0D0E]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  Карта проезда
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'photo'
                      ? 'bg-[#A3E635] text-[#0B0D0E]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  Фото офиса
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-[#161A1E] min-h-[320px]">
              {viewMode === 'map' ? (
                <iframe
                  title="Карта проезда - Электро вело точка 161, Краснодар, ул. 40-летия Победы, 37В"
                  src={BUSINESS_INFO.yandexMapEmbedUrl}
                  className="w-full h-full min-h-[320px] lg:min-h-[410px] border-0"
                  loading="lazy"
                />
              ) : (
                <ResilientImage
                  src={SITE_MEDIA.location}
                  alt="Точка выдачи Электро вело точка 161 в Краснодаре на ул. 40-летия Победы, 37В"
                  fallbackLabel="Офис Электро вело точка 161"
                  className="w-full h-full object-cover min-h-[320px] lg:max-h-[440px]"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
