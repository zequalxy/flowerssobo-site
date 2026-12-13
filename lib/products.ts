export type StemPricing = {
  /** Цена за штуку, ₽. Для луковиц зависит от выбранного количества. */
  perStem: number | Record<number, number>;
  /** Согласованные цены наборов без округления, например 101 красная роза. */
  fixedTotals?: Record<number, number>;
  /** Варианты количества в селекторе, по возрастанию. */
  options: number[];
  /** Показывать все варианты количества вместе с ценами. */
  showPriceTable?: boolean;
  /** Сколько штук на фото карточки — выводим подпись «на фото — N шт». */
  photoCount?: number;
};

export type RawProduct = {
  slug: string;
  name: string;
  description: string;
  flowers: string[];
  /** Цена без выбора количества. Для поштучных вычисляется по тарифам. */
  price?: number;
  /** Базовая цена без выбора количества, если итог зависит от оформления. */
  priceFrom?: boolean;
  isSeasonal?: boolean;
  orderLabel?: string;
  stems?: StemPricing;
  /** Pre-fills the order form's category when «Заказать» is pressed. */
  formCategory: string;
  /** Фото 4:5 для плитки и раскрытой карточки. */
  image: string;
  /** CSS object-position — нужен только для нескадрированных (архивных) фото. */
  imagePosition?: string;
};

export type Product = Omit<RawProduct, "price"> & {
  /** Цена витрины. У луковиц показываем минимальную цену за штуку. */
  price: number;
};

const roseQuantities = [9, 15, 19, 25, 51, 101];
const flowerQuantities = [9, 11, 15, 19, 25];

const raw: RawProduct[] = [
  {
    slug: "amaryllis-bulb",
    name: "Луковица амариллиса в воске",
    description:
      "Луковица в бархатной или вязаной «одёжке» цветёт сама, без воды и земли. Через три-четыре недели даёт крупные красные цветы. Чем больше луковиц, тем ниже цена за штуку.",
    flowers: [],
    stems: {
      perStem: { 1: 3900, 3: 3700, 5: 3500, 10: 3300 },
      options: [1, 3, 5, 10],
      showPriceTable: true,
    },
    isSeasonal: true,
    formCategory: "Луковицы",
    orderLabel: "Заказать",
    image: "/images/december/lukovitsy_amarillisa.jpg",
  },
  {
    slug: "pine-wreath",
    name: "Венок хвойный",
    description:
      "Венок из живой хвои. Соберём из разных видов хвои и дополним гирляндой, лентами и декором под ваш интерьер. Итоговая цена зависит от наполнения.",
    flowers: [],
    price: 5000,
    priceFrom: true,
    isSeasonal: true,
    formCategory: "Венок",
    image: "/images/december/venok_60sm.jpg",
  },
  {
    slug: "hvoiny-buket",
    name: "Хвойный букет",
    description:
      "Большой букет из нескольких видов хвои с сухоцветами, шишками и синеголовником. Пахнет зимним лесом и долго стоит.",
    flowers: [],
    price: 20000,
    isSeasonal: true,
    formCategory: "Кастомный букет",
    image: "/images/december/03_hvoiny_buket.jpg",
  },
  {
    slug: "zimniy-buket",
    name: "Зимний букет",
    description:
      "Яркий зимний букет: красный амарант, амариллисы, илекс, магнолия, протея и хвоя.",
    flowers: [],
    price: 11000,
    isSeasonal: true,
    formCategory: "Кастомный букет",
    image: "/images/december/04_zimniy_buket.jpg",
  },
  {
    slug: "belyi-buket-s-amarillisom",
    name: "Белый букет с амариллисом",
    description:
      "Нежный белый букет: амариллис, эустома, хамелациум и заснеженные веточки.",
    flowers: [],
    price: 5500,
    isSeasonal: true,
    formCategory: "Кастомный букет",
    image: "/images/december/05_belyi_buket_s_amarillisom.jpg",
  },
  {
    slug: "krasny-buket-so-strelitsiey",
    name: "Красный букет со стрелицией",
    description:
      "Праздничный букет из красных амариллисов, стрелиции, илекса и леукоспермума.",
    flowers: [],
    price: 5500,
    isSeasonal: true,
    formCategory: "Кастомный букет",
    image: "/images/december/06_krasny_buket_so_strelitsiey.jpg",
  },
  {
    slug: "novogodnyaya-svecha",
    name: "Новогодняя свеча в стекле",
    description:
      "Ароматическая свеча в золотом стеклянном шаре с крышкой и бархатной лентой. Два фитиля и тёплый мерцающий свет. Готовый подарок к празднику.",
    flowers: [],
    price: 7900,
    isSeasonal: true,
    formCategory: "Свеча",
    orderLabel: "Заказать",
    image: "/images/december/07_novogodnyaya_svecha.jpg",
  },
  {
    slug: "roza-krasnaya",
    name: "Роза красная",
    description:
      "Круглый моно из красных роз: плотная сборка и глубокий цвет. На фото 101 роза.",
    flowers: [],
    stems: {
      perStem: 198,
      options: roseQuantities,
      showPriceTable: true,
      fixedTotals: { 101: 20000 },
    },
    formCategory: "Монобукет",
    image: "/images/december/krasnaya_roza_198.jpg",
  },
  {
    slug: "roza-kustovaya",
    name: "Элитная кустовая роза Кения",
    description:
      "Элитная кустовая роза из Кении: много мелких бутонов на каждой ветке, пышный и нежный объём.",
    flowers: [],
    stems: { perStem: 658, options: roseQuantities, showPriceTable: true },
    formCategory: "Монобукет",
    image: "/images/december/kustovaya_roza_658.jpg",
  },
  {
    slug: "kustovaya-roza-mix",
    name: "Премиальная садовая кустовая роза Mansfield Park",
    description:
      "Садовая кустовая роза Mansfield Park: много пионовидных бутонов на ветке в нежных кремовых и пудрово-розовых тонах.",
    flowers: [],
    stems: { perStem: 738, options: roseQuantities, showPriceTable: true },
    formCategory: "Монобукет",
    image: "/images/december/10_mansfield_park.jpg",
  },
  {
    slug: "roza-belaya",
    name: "Роза белая",
    description: "Моно из белых роз: чистый, светлый и всегда уместный.",
    flowers: [],
    stems: { perStem: 149, options: roseQuantities, showPriceTable: true },
    formCategory: "Монобукет",
    image: "/images/december/belaya_roza_149.jpg",
  },
  {
    slug: "roza-metrovaya",
    name: "Роза метровая",
    description:
      "Розы на длинном стебле около метра. Эффектный высокий букет для особого случая.",
    flowers: [],
    stems: { perStem: 488, options: roseQuantities, showPriceTable: true },
    formCategory: "Монобукет",
    image: "/images/december/metrovaya_roza_488.jpg",
  },
  {
    slug: "ranunkulyus",
    name: "Ранункулюс",
    description:
      "Моно из ранункулюсов с многослойными бутонами, похожими на маленькие пионы.",
    flowers: [],
    stems: { perStem: 638, options: flowerQuantities, showPriceTable: true },
    formCategory: "Монобукет",
    image: "/images/december/ranunkulyus_638.jpg",
  },
  {
    slug: "rozy-miks-odnogolovye",
    name: "Розы микс, гибридные одноголовые",
    description:
      "Микс гибридных одноголовых роз: крупные бутоны с волнистыми лепестками в персиковых и розовых тонах. На фото 51 роза.",
    flowers: [],
    stems: {
      perStem: 373,
      options: roseQuantities,
      showPriceTable: true,
      fixedTotals: { 51: 19000 },
    },
    formCategory: "Монобукет",
    image: "/images/december/14_rozy_miks_odnogolovye.jpg",
  },
  {
    slug: "eustoma-belaya",
    name: "Эустома",
    description:
      "Пышный моно из белой эустомы — лёгкий, ажурный и очень деликатный. Каждая ветка даёт несколько раскрытых бутонов.",
    flowers: ["Эустома"],
    stems: { perStem: 398, options: flowerQuantities, photoCount: 19 },
    formCategory: "Монобукет",
    image: "/images/detail/eustoma-belaya.jpg",
  },
  {
    slug: "hrizantema",
    name: "Хризантема",
    description:
      "Объёмный моно из кустовой хризантемы в белых и розовых тонах. Стойкий и долго стоит в вазе.",
    flowers: [],
    stems: { perStem: 398, options: flowerQuantities, showPriceTable: true },
    formCategory: "Монобукет",
    image: "/images/december/16_hrizantema.jpg",
  },
  {
    slug: "gortenziya-sad-roza",
    name: "Гортензия и садовая роза",
    description:
      "Сборный букет из голубой гортензии, ароматной маттиолы и пионовидной садовой розы — пастельный, объёмный и нежный.",
    flowers: ["Гортензия", "Маттиола", "Садовая роза"],
    price: 10000,
    formCategory: "Кастомный букет",
    image: "/images/detail/gortenziya-sad-roza.jpg",
  },
  {
    slug: "mattiola-belaya",
    name: "Маттиола",
    description:
      "Ароматный моно из белой маттиолы — воздушные соцветия и тот самый густой сладкий запах, который заполняет комнату.",
    flowers: ["Маттиола"],
    stems: { perStem: 388, options: [9, 11, 15, 21, 25] },
    formCategory: "Монобукет",
    image: "/images/detail/mattiola-belaya.jpg",
  },
  {
    slug: "diantus-mix",
    name: "Диантус",
    description:
      "Кружевной моно из диантуса — нежный и очень стойкий, стоит в вазе дольше многих. Соберём в различных оттенках: от пудрового до насыщенного.",
    flowers: ["Диантус"],
    stems: { perStem: 128, options: [15, 25, 51, 101] },
    formCategory: "Монобукет",
    image: "/images/detail/diantus-mix.jpg",
  },
];

/**
 * Витринное округление: вверх до ближайшего ценника на «…90».
 * 564 → 590, 1 920 → 1 990, 6 500 → 6 590. Применяется к суммам
 * «количество × цена за штуку»; фикс-цены сборных не трогаем.
 */
export function prettyPrice(value: number): number {
  return Math.ceil((value + 10) / 100) * 100 - 10;
}

/** Точные цены наборов и луковиц не округляем. */
export function stemTotal(stems: StemPricing, qty: number): number {
  const fixed = stems.fixedTotals?.[qty];
  if (fixed !== undefined) return fixed;
  if (typeof stems.perStem !== "number") return qty * stems.perStem[qty];
  return prettyPrice(qty * stems.perStem);
}

function displayPrice({ stems, price }: RawProduct): number {
  if (!stems) return price ?? 0;
  if (typeof stems.perStem !== "number") {
    return Math.min(...Object.values(stems.perStem));
  }
  return stemTotal(stems, stems.options[0]);
}

export const products: Product[] = raw.map((p) => ({
  ...p,
  price: displayPrice(p),
}));

/** «7 500 ₽» with a narrow no-break space as the thousands separator. */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat("ru-RU").format(value) + " ₽";
}
