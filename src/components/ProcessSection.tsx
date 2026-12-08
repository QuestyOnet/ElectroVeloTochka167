import { ArrowDown } from 'lucide-react';
import { BUSINESS_INFO, PROCESS_STEPS } from '../data/siteConfig';

interface ProcessSectionProps {
  onStartOrder: () => void;
}

export function ProcessSection({ onStartOrder }: ProcessSectionProps) {
  return (
    <section id="process" className="py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs sm:text-sm text-[#A3E635] font-medium">
              Порядок оформления
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Как начать аренду
            </h2>
          </div>

          <button
            type="button"
            onClick={onStartOrder}
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-xl border border-white/15 bg-[#14171A] hover:bg-[#1C2024] text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Перейти к заявке</span>
            <ArrowDown className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item) => (
            <article
              key={item.step}
              className="p-6 rounded-2xl bg-[#121518] border border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-2xl font-bold text-[#A3E635] tabular-nums">
                  {item.step}
                </div>
                <h3 className="font-display text-lg font-bold text-white mt-4">
                  {item.title}
                </h3>
                {item.step === '01' ? (
                  <p className="text-sm text-zinc-400 leading-relaxed mt-2">
                    Выберите модель и тариф в форме на сайте или напишите напрямую{' '}
                    <a
                      href={BUSINESS_INFO.whatsappBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A3E635] hover:text-[#BEF264] font-medium underline underline-offset-4 transition-colors"
                    >
                      в WhatsApp
                    </a>{' '}
                    / позвоните по номеру{' '}
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-zinc-200 hover:text-white transition-colors tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                ) : (
                  <p className="text-sm text-zinc-400 leading-relaxed mt-2">
                    {item.description}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
