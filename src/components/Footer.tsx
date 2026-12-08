import { BUSINESS_INFO, SITE_MEDIA, buildWhatsAppUrl } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#08090A] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Business Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 bg-white shrink-0">
                <ResilientImage
                  src={SITE_MEDIA.logo}
                  alt="Логотип Электро вело точка 161"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-display text-lg font-bold text-white">
                  {BUSINESS_INFO.brandName}
                </div>
                <div className="text-xs text-zinc-400">
                  Краснодар · Аренда, выкуп, продажа и ремонт
                </div>
              </div>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Аренда и выкуп электровелосипедов Wenbox U2 Pro и Liming U2 Pro, продажа техники и запчастей, собственная мастерская и подбор в Краснодаре.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-semibold text-zinc-300">Навигация</div>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a href="#catalog" className="hover:text-white transition-colors">
                  Каталог моделей
                </a>
              </li>
              <li>
                <a href="#tariffs" className="hover:text-white transition-colors">
                  Тарифы и выкуп
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Ремонт и запчасти
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  Как начать аренду
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Частые вопросы
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-semibold text-zinc-300">Контакты</div>
            <div className="space-y-2 text-sm text-zinc-400">
              <div>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono text-white hover:text-[#A3E635] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div>
                {BUSINESS_INFO.address} ({BUSINESS_INFO.addressDetail})
              </div>
              <div className="tabular-nums">{BUSINESS_INFO.scheduleMain}</div>
              <div className="pt-1">
                <a
                  href={buildWhatsAppUrl('Здравствуйте! Вопрос с сайта Электро вело точка 161.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A3E635] hover:text-[#BEF264] font-medium transition-colors"
                >
                  Написать в WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-500">
          <div>
            © {year} {BUSINESS_INFO.brandName}. Краснодар.
          </div>
          <div>
            Условия аренды и выкупа действуют для лиц от 18 лет при наличии документа, подтверждающего личность.
          </div>
        </div>
      </div>
    </footer>
  );
}
