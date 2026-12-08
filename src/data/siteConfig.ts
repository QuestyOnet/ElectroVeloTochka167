export type BikeModelId = 'wenbox-u2-pro' | 'liming-u2-pro' | 'consult';
export type ServiceTariffId = 'rent' | 'buyout' | 'purchase' | 'repair-parts';

export interface BikeSpec {
  label: string;
  value: string;
}

export interface BikeModel {
  id: Exclude<BikeModelId, 'consult'>;
  name: string;
  shortLabel: string;
  tagline: string;
  description: string;
  specs: BikeSpec[];
  rentPrice: string;
  depositNote: string;
  buyoutPrice: string;
  image: string;
  secondaryImage?: string;
  alt: string;
}

export interface TariffPlan {
  id: 'rent' | 'buyout';
  title: string;
  subtitle: string;
  price: string;
  pricePeriod: string;
  highlights: { label: string; value: string }[];
  note: string;
  ctaLabel: string;
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  actionLabel: string;
  image: string;
  alt: string;
  whatsappTopic: string;
  targetTariff: ServiceTariffId;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_MEDIA = {
  logo: './images/logo.png',
  heroBike: './assets/aistudio/photo_10_2026-12-08_17-48-41_b09ebb94.jpg',
  fleetPark: './assets/aistudio/photo_11_2026-12-08_17-48-41_d2c6fe7d.jpg',
  wenboxPrimary: './assets/aistudio/photo_7_2026-12-08_17-48-41_87f419d2.jpg',
  wenboxSecondary: './assets/aistudio/photo_1_2026-12-08_17-48-41_20e231f0.jpg',
  limingPrimary: './assets/aistudio/photo_10_2026-12-08_17-48-41_b09ebb94.jpg',
  serviceRepair: './assets/aistudio/photo_2_2026-12-08_17-48-41_567d0092.jpg',
  serviceSale: './assets/aistudio/photo_11_2026-12-08_17-48-41_d2c6fe7d.jpg',
  serviceParts: './assets/aistudio/photo_8_2026-12-08_17-48-41_af4ca12b.jpg',
  serviceSelection: './assets/aistudio/photo_3_2026-12-08_17-48-41_a6896316.jpg',
  partsWorkshop: './assets/aistudio/photo_6_2026-12-08_17-48-41_a398058a.jpg',
  workshop: './images/workshop.webp',
  location: './images/location.webp',
  showroomParts: './images/showroom-parts.webp',
  partsBatteries: './images/parts-batteries.webp',
  partsBrakes: './images/parts-brakes.webp',
  partsBody: './images/parts-body.webp',
} as const;

export const BUSINESS_INFO = {
  brandName: 'Электро Вело Точка 161',
  city: 'Краснодар',
  fleetSize: 'Более 25 велосипедов в наличии, парк расширяется',
  phoneDisplay: '+7 928 116-84-47',
  phoneHref: 'tel:+79281168447',
  whatsappDigits: '79281168447',
  whatsappBaseUrl: 'https://wa.me/79281168447',
  maxPhoneDisplay: '+7 928 116-84-47',
  maxWebUrl: 'https://web.max.ru/',
  address: 'г. Краснодар, ул. 40-летия Победы, 37В',
  addressDetail: 'территория бизнес-парка',
  scheduleMain: 'Понедельник - суббота: 10:00-19:00',
  scheduleSunday: 'Воскресенье: выходной',
  scheduleNote: 'По предварительной договорённости возможны встречи вне графика.',
  yandexMapUrl:
    'https://yandex.ru/maps/?text=%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D0%B4%D0%B0%D1%80%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%2040-%D0%BB%D0%B5%D1%82%D0%B8%D1%8F%20%D0%9F%D0%BE%D0%B1%D0%B5%D0%B4%D1%8B%2C%2037%D0%92',
  yandexMapEmbedUrl:
    'https://yandex.ru/map-widget/v1/?text=%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D0%B4%D0%B0%D1%80%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%2040-%D0%BB%D0%B5%D1%82%D0%B8%D1%8F%20%D0%9F%D0%BE%D0%B1%D0%B5%D0%B4%D1%8B%2C%2037%D0%92&z=16',
  twoGisUrl:
    'https://2gis.ru/krasnodar/search/%D1%83%D0%BB.%2040-%D0%BB%D0%B5%D1%82%D0%B8%D1%8F%20%D0%9F%D0%BE%D0%B1%D0%B5%D0%B4%D1%8B%2C%2037%D0%92',
} as const;

export const ADVANTAGES = [
  {
    number: '01',
    title: 'Доступная аренда',
    description:
      'Фиксированная стоимость 4 000 ₽ в неделю. Можно начать работу без крупных первоначальных вложений.',
  },
  {
    number: '02',
    title: 'Понятные условия',
    description:
      'Прозрачные тарифы на аренду и выкуп, фиксированный залог 3 000 ₽. Возможны индивидуальные условия при встрече.',
  },
  {
    number: '03',
    title: 'Помощь при поломках',
    description:
      'При поломке свяжитесь с арендодателем - возможен выезд владельца. Оперативное обслуживание в собственной мастерской.',
  },
  {
    number: '04',
    title: 'Возможность выкупа',
    description:
      'Любую модель можно оформить в аренду с последующим выкупом на срок 6 месяцев с понятным еженедельным платежом.',
  },
] as const;

export const BIKE_MODELS: BikeModel[] = [
  {
    id: 'wenbox-u2-pro',
    name: 'Wenbox U2 Pro',
    shortLabel: 'Wenbox U2 Pro',
    tagline: 'Электровелосипед · Аренда и выкуп',
    description:
      'Электровелосипед из нашего парка в Краснодаре. Доступен для недельной аренды, аренды с последующим выкупом и покупки. Осмотреть и протестировать можно в офисе перед оформлением.',
    specs: [
      { label: 'Мощность', value: '1500 Вт' },
      { label: 'Аккумулятор', value: '60 В, 45 или 52 А·ч' },
      { label: 'Запас хода', value: 'до 90-110 км' },
      { label: 'Скорость', value: 'до 60 км/ч' },
      { label: 'Колёса', value: '16 дюймов' },
      { label: 'Нагрузка', value: 'до 200 кг' },
      { label: 'Тормоза', value: 'гидравлические дисковые' },
      { label: 'Подвеска', value: 'передняя и задняя' },
    ],
    rentPrice: '4 000 ₽ / неделя',
    depositNote: 'Залог 3 000 ₽',
    buyoutPrice: '25 000 ₽ взнос · 5 500 ₽ / нед',
    image: SITE_MEDIA.wenboxPrimary,
    secondaryImage: SITE_MEDIA.wenboxSecondary,
    alt: 'Электровелосипед Wenbox U2 Pro в шоуруме Электро Вело Точка 161 в Краснодаре',
  },
  {
    id: 'liming-u2-pro',
    name: 'Liming U2 Pro',
    shortLabel: 'Liming U2 Pro',
    tagline: 'Электровелосипед · Аренда и выкуп',
    description:
      'Практичный электровелосипед из нашего парка с удобной посадкой и задним багажником. Выдаётся в обычную аренду, под выкуп на 6 месяцев или к продаже после личного осмотра.',
    specs: [
      { label: 'Платформа', value: 'U2 Pro' },
      { label: 'Аккумулятор', value: '60 В, 45 А·ч' },
      { label: 'Запас хода', value: 'до 120 км (заявление продавца)' },
      { label: 'Колёса', value: '16 дюймов' },
      { label: 'Мощность', value: 'в карточке указано 240 Вт' },
    ],
    rentPrice: '4 000 ₽ / неделя',
    depositNote: 'Залог 3 000 ₽',
    buyoutPrice: '25 000 ₽ взнос · 5 500 ₽ / нед',
    image: SITE_MEDIA.limingPrimary,
    alt: 'Электровелосипед Liming U2 Pro в офисе Электро Вело Точка 161 в Краснодаре',
  },
];

export const TARIFF_PLANS: TariffPlan[] = [
  {
    id: 'rent',
    title: 'Обычная аренда',
    subtitle: 'Недельный формат без длительных обязательств',
    price: '4 000 ₽',
    pricePeriod: 'за неделю',
    highlights: [
      { label: 'Залог', value: '3 000 ₽' },
      { label: 'Возраст', value: 'от 18 лет' },
      { label: 'Документ', value: 'удостоверение личности' },
    ],
    note: 'Условия могут обсуждаться индивидуально при встрече в офисе.',
    ctaLabel: 'Выбрать обычную аренду',
    featured: false,
  },
  {
    id: 'buyout',
    title: 'Аренда с выкупом',
    subtitle: 'Постепенный переход велосипеда в вашу собственность',
    price: '5 500 ₽',
    pricePeriod: 'каждую неделю',
    highlights: [
      { label: 'Первоначальный взнос', value: '25 000 ₽' },
      { label: 'Срок выкупа', value: '6 месяцев' },
      { label: 'Возраст и документ', value: 'от 18 лет, паспорт / документ' },
      { label: 'Гибкость', value: 'возможны индивидуальные условия' },
    ],
    note: 'После завершения выплат по договору велосипед остаётся у вас.',
    ctaLabel: 'Выбрать аренду с выкупом',
    featured: true,
  },
];

export const RENTAL_REQUIREMENTS = [
  {
    title: 'Возраст от 18 лет',
    detail: 'Оформление доступно совершеннолетним клиентам.',
  },
  {
    title: 'Документ, подтверждающий личность',
    detail: 'Потребуется оригинал документа при получении велосипеда в офисе.',
  },
  {
    title: 'Поддержка при поломках',
    detail:
      'При поломке необходимо сразу связаться с арендодателем. Возможен выезд владельца или доставка велосипеда до офиса.',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'repair',
    number: '01',
    title: 'Ремонт электровелосипедов',
    description:
      'Обслуживание и ремонт в собственной мастерской по адресу ул. 40-летия Победы, 37В. При поломке арендного велосипеда возможен выезд владельца или доставка техники до офиса.',
    actionLabel: 'Записаться на ремонт',
    image: SITE_MEDIA.serviceRepair,
    alt: 'Замена деталей и ремонт электровелосипедов в мастерской Электро Вело Точка 161',
    whatsappTopic: 'Здравствуйте! Интересует ремонт электровелосипеда.',
    targetTariff: 'repair-parts',
  },
  {
    id: 'sale',
    number: '02',
    title: 'Продажа электровелосипедов',
    description:
      'Продажа моделей Wenbox U2 Pro и Liming U2 Pro в Краснодаре. Можно приехать на территорию бизнес-парка, осмотреть технику вживую и обсудить условия покупки.',
    actionLabel: 'Узнать о покупке',
    image: SITE_MEDIA.serviceSale,
    alt: 'Электровелосипеды на продажу в шоуруме Электро Вело Точка 161',
    whatsappTopic: 'Здравствуйте! Интересует покупка электровелосипеда.',
    targetTariff: 'purchase',
  },
  {
    id: 'parts',
    number: '03',
    title: 'Продажа запчастей',
    description:
      'В наличии комплектующие и расходники: аккумуляторы и зарядные устройства, контроллеры, фары, тормозные калиперы и колодки, ручки, зеркала, держатели и элементы корпуса.',
    actionLabel: 'Подобрать запчасти',
    image: SITE_MEDIA.serviceParts,
    alt: 'Зеркала, держатели и комплектующие для электровелосипедов в наличии',
    whatsappTopic: 'Здравствуйте! Нужны запчасти для электровелосипеда.',
    targetTariff: 'repair-parts',
  },
  {
    id: 'selection',
    number: '04',
    title: 'Подбор электровелосипеда',
    description:
      'Поможем выбрать между Wenbox U2 Pro и Liming U2 Pro и подскажем подходящий формат - недельная аренда, аренда с выкупом или покупка под ваши задачи.',
    actionLabel: 'Заказать подбор',
    image: SITE_MEDIA.serviceSelection,
    alt: 'Электро Вело Точка 161 - аренда, продажа и ремонт электровелосипедов в Краснодаре',
    whatsappTopic: 'Здравствуйте! Нужен подбор электровелосипеда.',
    targetTariff: 'purchase',
  },
];

export const PARTS_GALLERY = [
  {
    title: 'Аккумуляторы и электрика',
    image: SITE_MEDIA.partsBatteries,
    alt: 'Аккумуляторы Liming, Wenbox, Aimiko, контроллеры и фары',
  },
  {
    title: 'Тормозные системы и рули',
    image: SITE_MEDIA.partsBrakes,
    alt: 'Гидравлические тормоза, калиперы, колодки и ручки газа',
  },
  {
    title: 'Пластик и элементы корпуса',
    image: SITE_MEDIA.partsBody,
    alt: 'Комплекты пластика, крылья и панели корпуса Wenbox U2 Pro',
  },
  {
    title: 'Покрышки, склад и мастерская',
    image: SITE_MEDIA.partsWorkshop,
    alt: 'Покрышки, стеллажи с запчастями и зона обслуживания в офисе',
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Оставить заявку',
    description:
      'Выберите модель и тариф в форме на сайте или напишите напрямую в WhatsApp / позвоните по номеру +7 928 116-84-47.',
  },
  {
    step: '02',
    title: 'Обсудить условия',
    description:
      'Согласуем формат аренды или выкупа, проверим наличие нужной модели из офиса (более 25 велосипедов в наличии) и договоримся о времени встречи.',
  },
  {
    step: '03',
    title: 'Подтвердить личность',
    description:
      'Возьмите с собой документ, подтверждающий личность (возраст от 18 лет)',
  },
  {
    step: '04',
    title: 'Получить велосипед',
    description:
      'Заберите подготовленный электровелосипед в нашем офисе по адресу г. Краснодар, ул. 40-летия Победы, 37В.',
  },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'how-to-rent',
    question: 'Как оформить аренду?',
    answer:
      'Оставьте заявку через форму на сайте или напишите в WhatsApp по номеру +7 928 116-84-47. Мы обсудим условия, договоримся о времени встречи в офисе на ул. 40-летия Победы, 37В (территория бизнес-парка), оформим документы и выдадим велосипед.',
  },
  {
    id: 'deposit',
    question: 'Какой залог?',
    answer:
      'При обычной аренде (4 000 рублей за неделю) залог составляет 3 000 рублей. Все условия могут дополнительно обсуждаться индивидуально при встрече.',
  },
  {
    id: 'breakdown',
    question: 'Что делать при поломке?',
    answer:
      'При поломке необходимо связаться с арендодателем по телефону или в мессенджере. Для решения проблемы возможен выезд владельца или доставка велосипеда до офиса.',
  },
  {
    id: 'buyout',
    question: 'Можно ли выкупить велосипед?',
    answer:
      'Да, у нас действует аренда с последующим выкупом: первоначальный взнос 25 000 рублей, далее 5 500 рублей каждую неделю в течение 6 месяцев. Также возможны индивидуальные условия, которые обсуждаются при встрече.',
  },
  {
    id: 'documents',
    question: 'Какие документы нужны?',
    answer:
      'Необходим документ, подтверждающий личность. Минимальный возраст для оформления аренды или выкупа - от 18 лет.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
