import { ArrowRight, Check } from 'lucide-react';
import { RENTAL_REQUIREMENTS, TARIFF_PLANS } from '../data/siteConfig';

interface TariffsSectionProps {
  onSelectTariff: (tariffId: 'rent' | 'buyout') => void;
}

export function TariffsSection({ onSelectTariff }: TariffsSectionProps) {
  return (
    <section id="tariffs" className="py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs sm:text-sm text-[#A3E635] font-medium">
              Тарифы и условия
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Выберите удобный формат
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md">
            Стоимость одинакова для моделей Wenbox U2 Pro и Liming U2 Pro. Все детали можно уточнить при личной встрече или в сообщениях.
          </p>
        </div>

        {/* 2 Tariff Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {TARIFF_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200 ${
                plan.featured
                  ? 'bg-[#151A14] border border-[#A3E635]/40'
                  : 'bg-[#121518] border border-white/10 hover:border-white/20'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-zinc-400">
                    {plan.id === 'rent' ? 'Формат 01 · Недельная оплата' : 'Формат 02 · Выкуп за 6 месяцев'}
                  </span>
                  {plan.featured && (
                    <span className="text-xs font-semibold text-[#A3E635]">
                      С переходом в собственность
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold text-white mt-2">
                  {plan.title}
                </h3>
                <p className="text-sm text-zinc-400 mt-1">{plan.subtitle}</p>

                <div className="mt-6 pb-6 border-b border-white/10 flex items-baseline gap-2.5">
                  <span className="font-mono text-3xl sm:text-4xl font-bold text-white tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-sm text-zinc-400">{plan.pricePeriod}</span>
                </div>

                <dl className="mt-6 space-y-3.5">
                  {plan.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start justify-between gap-4 text-sm"
                    >
                      <dt className="flex items-center gap-2.5 text-zinc-400">
                        <Check
                          className="w-4 h-4 text-[#A3E635] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </dt>
                      <dd className="font-medium text-white text-right tabular-nums">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
                <p className="text-xs sm:text-sm text-zinc-400">{plan.note}</p>
                <button
                  type="button"
                  onClick={() => onSelectTariff(plan.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] ${
                    plan.featured
                      ? 'bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0D0E]'
                      : 'bg-white/10 hover:bg-white/15 text-white border border-white/10'
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Requirements Strip directly adjacent to Tariffs */}
        <div className="mt-8 rounded-2xl bg-[#121518] border border-white/10 p-6 sm:p-8">
          <h3 className="font-display text-lg font-bold text-white mb-5">
            Основные требования
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RENTAL_REQUIREMENTS.map((req, index) => (
              <div key={req.title} className="space-y-1.5">
                <div className="font-mono text-xs text-[#A3E635] tabular-nums">
                  0{index + 1}
                </div>
                <div className="text-base font-semibold text-white">{req.title}</div>
                <p className="text-sm text-zinc-400 leading-relaxed">{req.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
