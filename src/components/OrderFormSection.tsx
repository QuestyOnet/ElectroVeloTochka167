import { useMemo, useRef, useState } from 'react';
import { Check, Copy, MessageCircle, PhoneCall } from 'lucide-react';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  type BikeModelId,
  type ServiceTariffId,
} from '../data/siteConfig';

interface OrderFormSectionProps {
  selectedModel: BikeModelId;
  selectedTariff: ServiceTariffId;
  onModelChange: (model: BikeModelId) => void;
  onTariffChange: (tariff: ServiceTariffId) => void;
}

const MODEL_OPTIONS: { id: BikeModelId; label: string }[] = [
  { id: 'wenbox-u2-pro', label: 'Wenbox U2 Pro' },
  { id: 'liming-u2-pro', label: 'Liming U2 Pro' },
  { id: 'consult', label: 'Помочь с выбором на месте' },
];

const TARIFF_OPTIONS: { id: ServiceTariffId; label: string; hint: string }[] = [
  {
    id: 'rent',
    label: 'Обычная аренда',
    hint: '4 000 ₽ / неделя · залог 3 000 ₽',
  },
  {
    id: 'buyout',
    label: 'Аренда с выкупом',
    hint: 'Взнос 25 000 ₽ · 5 500 ₽ / нед · 6 мес',
  },
  {
    id: 'purchase',
    label: 'Покупка или подбор',
    hint: 'Уточнить наличие и стоимость',
  },
  {
    id: 'repair-parts',
    label: 'Ремонт, продажа запчастей',
    hint: 'Сервис на ул. 40-летия Победы, 37В',
  },
];

export function OrderFormSection({
  selectedModel,
  selectedTariff,
  onModelChange,
  onTariffChange,
}: OrderFormSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  const selectedModelLabel =
    MODEL_OPTIONS.find((item) => item.id === selectedModel)?.label ?? 'Wenbox U2 Pro';
  const selectedTariffOption =
    TARIFF_OPTIONS.find((item) => item.id === selectedTariff) ?? TARIFF_OPTIONS[0];

  const formattedMessage = useMemo(() => {
    const lines = [
      'Здравствуйте! Заявка с сайта «Электро Вело Точка 161» (Краснодар).',
      `Услуга: ${selectedTariffOption.label} (${selectedTariffOption.hint})`,
      `Модель: ${selectedModelLabel}`,
    ];

    if (name.trim()) {
      lines.push(`Имя: ${name.trim()}`);
    }
    if (phone.trim()) {
      lines.push(`Телефон: ${phone.trim()}`);
    }
    if (comment.trim()) {
      lines.push(`Комментарий: ${comment.trim()}`);
    }

    return lines.join('\n');
  }, [selectedTariffOption, selectedModelLabel, name, phone, comment]);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(formattedMessage), [formattedMessage]);

  const validateFields = (): boolean => {
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    if (!name.trim()) {
      setValidationError('Укажите ваше имя, чтобы мы знали, как к вам обращаться.');
      nameInputRef.current?.focus();
      return false;
    }
    if (cleanPhone.length < 10) {
      setValidationError('Укажите корректный номер телефона для связи (минимум 10 цифр).');
      phoneInputRef.current?.focus();
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleWhatsAppClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateFields()) {
      event.preventDefault();
    }
  };

  const handleCopyMessage = async () => {
    if (!validateFields()) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setValidationError('Не удалось скопировать текст. Используйте кнопку отправки в WhatsApp.');
    }
  };

  return (
    <section id="order" className="py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Explanation & Live Message Preview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="text-xs sm:text-sm text-[#A3E635] font-medium">
                Быстрое оформление
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Оставить заявку в WhatsApp
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Выберите модель велосипеда и формат обращения. Форма автоматически сформирует готовое сообщение и откроет чат в WhatsApp с владельцем без лишних звонков и ожиданий.
              </p>
            </div>

            {/* Live Message Preview */}
            <div className="rounded-2xl bg-[#121518] border border-white/10 p-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Предпросмотр сообщения для WhatsApp</span>
                <span className="font-mono text-[#A3E635] tabular-nums">
                  {BUSINESS_INFO.phoneDisplay}
                </span>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-zinc-200 leading-relaxed bg-[#0B0D0E] rounded-xl p-4 border border-white/[0.06]">
                {formattedMessage}
              </pre>
            </div>

            <div className="flex items-center gap-3 text-sm text-zinc-400">
              <PhoneCall className="w-4 h-4 text-[#A3E635] shrink-0" aria-hidden="true" />
              <span>
                Предпочитаете звонок?{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-white font-medium hover:text-[#A3E635] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 rounded-2xl bg-[#121518] border border-white/10 p-6 sm:p-8 space-y-6">
            {/* Step 1: Model Selection */}
            <div className="space-y-2.5">
              <span className="block text-sm font-semibold text-white">
                1. Выберите модель электровелосипеда
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {MODEL_OPTIONS.map((option) => {
                  const active = selectedModel === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onModelChange(option.id)}
                      className={`px-4 py-3 rounded-xl text-left text-sm font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#A3E635]/15 border-[#A3E635] text-white'
                          : 'bg-[#0B0D0E] border-white/10 text-zinc-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Tariff / Type Selection */}
            <div className="space-y-2.5">
              <span className="block text-sm font-semibold text-white">
                2. Выберите тип аренды или услуги
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TARIFF_OPTIONS.map((option) => {
                  const active = selectedTariff === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onTariffChange(option.id)}
                      className={`p-3.5 rounded-xl text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#A3E635]/15 border-[#A3E635] text-white'
                          : 'bg-[#0B0D0E] border-white/10 text-zinc-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <div className="text-sm font-semibold text-white">
                        {option.label}
                      </div>
                      <div className="text-xs text-zinc-400 mt-0.5 tabular-nums">
                        {option.hint}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="order-name"
                  className="block text-sm font-medium text-zinc-200 mb-1.5"
                >
                  Ваше имя
                </label>
                <input
                  ref={nameInputRef}
                  id="order-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="Например, Алексей"
                  autoComplete="name"
                  className="w-full px-4 py-3 rounded-xl bg-[#0B0D0E] border border-white/15 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-[#A3E635] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="order-phone"
                  className="block text-sm font-medium text-zinc-200 mb-1.5"
                >
                  Телефон для связи
                </label>
                <input
                  ref={phoneInputRef}
                  id="order-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="+7 900 000-00-00"
                  autoComplete="tel"
                  className="w-full px-4 py-3 rounded-xl bg-[#0B0D0E] border border-white/15 text-white placeholder:text-zinc-500 text-sm tabular-nums focus:outline-none focus:border-[#A3E635] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="order-comment"
                className="block text-sm font-medium text-zinc-200 mb-1.5"
              >
                Комментарий или удобное время визита (необязательно)
              </label>
              <textarea
                id="order-comment"
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Например: хочу приехать сегодня в 15:00 посмотреть Wenbox U2 Pro"
                className="w-full px-4 py-3 rounded-xl bg-[#0B0D0E] border border-white/15 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-[#A3E635] transition-colors resize-none"
              />
            </div>

            {validationError && (
              <div
                role="alert"
                className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-200"
              >
                {validationError}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0D0E] font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Отправить заявку в WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/15 bg-[#0B0D0E] hover:bg-white/5 text-sm font-medium text-zinc-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
                    <span>Текст скопирован</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                    <span>Скопировать текст</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
