export type StemPricing = {
  /** Цена за штуку, ₽. Для луковиц зависит от выбранного количества. */
  perStem: number | Record<number, number>;
  /** Согласованные цены наборов без округления, например 101 красная роза. */
  fixedTotals?: Record<number, number>;
  /** Варианты количества в селекторе, по возрастанию. */
  options: number[];
  /** Сколько штук на фото карточки — выводим подпись «на фото — N шт». */
  photoCount?: number;
  /**
   * Доплата за упаковку по выбранному количеству, ₽ (коробка L/XL и т.п.).
   * Молча входит в итоговую цену — отдельной строкой не показывается.
   */
  packaging?: Record<number, number>;
};

export type RawProduct = {
  slug: string;
  name: string;
  description: string;
  flowers: string[];
  /** Цена без выбора количества. Для поштучных вычисляется из первого варианта. */
  price?: number;
  /** Базовая цена без выбора количества, если итог зависит от оформления. */
  priceFrom?: boolean;
  isNew?: boolean;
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
  /** Фикс-цена сборного или минимальный вариант поштучного. */
  price: number;
};

const roseQuantities = [9, 15, 19, 25, 51, 101];
const flowerQuantities = [9, 11, 15, 19, 25];

const raw: RawProduct[] = [
  {
    slug: "amaryllis-bulb",
    name: "Луковица амариллиса в воске",
    description:
      "Луковица в бархатной или вязаной «одёжке» цветёт сама — без воды и земли. Через 3–4 недели даёт крупные красные цветы. Чем больше луковиц, тем ниже цена за штуку.",
    flowers: [],
    stems: {
      perStem: { 1: 3900, 3: 3700, 5: 3500, 10: 3300 },
      options: [1, 3, 5, 10],
    },
    isNew: true,
    formCategory: "Луковицы",
    orderLabel: "Заказать луковицы",
    image: "/images/december/lukovitsy_amarillisa.jpg",
  },
  {
    slug: "pine-wreath",
    name: "Венок хвойный, Ø 60 см",
    description:
      "Венок диаметром 60 см из живой хвои. Соберём из разных видов хвои и дополним гирляндой, лентами и декором под ваш интерьер; итоговая цена зависит от наполнения.",
    flowers: [],
    price: 5000,
    priceFrom: true,
    isNew: true,
    formCategory: "Венок",
    orderLabel: "Заказать венок",
    image: "/images/december/venok_60sm.jpg",
  },
  {
    slug: "roza-krasnaya",
    name: "Роза красная",
    description:
      "Круглый моно из красных роз: плотная сборка и глубокий цвет.",
    flowers: ["Красная роза"],
    stems: {
      perStem: 198,
      options: roseQuantities,
      photoCount: 101,
      fixedTotals: { 101: 20000 },
    },
    isNew: true,
    formCategory: "Монобукет",
    image: "/images/december/krasnaya_roza_198.jpg",
  },
  {
    slug: "roza-kustovaya",
    name: "Роза кустовая",
    description:
      "Моно из кустовой розы с множеством мелких бутонов на каждой ветке — пышный и нежный объём.",
    flowers: ["Кустовая роза"],
    stems: { perStem: 658, options: roseQuantities },
    isNew: true,
    formCategory: "Монобукет",
    image: "/images/december/kustovaya_roza_658.jpg",
  },
  {
    slug: "roza-belaya",
    name: "Роза белая",
    description: "Моно из белых роз — чистый, светлый и всегда уместный.",
    flowers: ["Белая роза"],
    stems: { perStem: 149, options: roseQuantities },
    isNew: true,
    formCategory: "Монобукет",
    image: "/images/december/belaya_roza_149.jpg",
  },
  {
    slug: "roza-metrovaya",
    name: "Роза метровая",
    description:
      "Розы на длинном стебле около метра — эффектный высокий букет для особого случая.",
    flowers: ["Метровая роза"],
    stems: { perStem: 488, options: roseQuantities },
    isNew: true,
    formCategory: "Монобукет",
    image: "/images/december/metrovaya_roza_488.jpg",
  },
  {
    slug: "ranunkulyus",
    name: "Ранункулюс",
    description:
      "Моно из ранункулюсов с многослойными бутонами, похожими на маленькие пионы.",
    flowers: ["Ранункулюс"],
    stems: { perStem: 638, options: flowerQuantities },
    isNew: true,
    formCategory: "Монобукет",
    image: "/images/december/ranunkulyus_638.jpg",
  },
  {
    slug: "kustovaya-roza-mix",
    name: "Кустовая роза",
    description:
      "Розово-кремовый микс кустовой розы с пионовидными бутонами — плотный, многослойный объём. Количество веток выбираете сами.",
    flowers: ["Кустовая роза"],
    stems: { perStem: 458, options: roseQuantities },
    formCategory: "Монобукет",
    image: "/images/detail/kustovaya-roza-mix.jpg",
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
    slug: "krasnaya-roza",
    name: "Красная роза",
    description:
      "Классический моно из красных роз: плотная сборка и насыщенный цвет. Подходит к любому поводу и просто без повода.",
    flowers: ["Красная роза"],
    stems: { perStem: 260, options: [9, 15, 19, 25, 51], photoCount: 25 },
    formCategory: "Монобукет",
    image: "/images/detail/krasnaya-roza.jpg",
  },
  {
    slug: "hrizantema",
    name: "Хризантема",
    description:
      "Объёмный моно из кустовой хризантемы — стойкий, яркий и долго стоит в вазе.",
    flowers: ["Кустовая хризантема"],
    stems: { perStem: 398, options: flowerQuantities },
    isNew: true,
    formCategory: "Монобукет",
    image: "/images/december/hrizantema_398.jpg",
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
    slug: "roza-51-korobka",
    name: "Роза в коробке",
    description:
      "Нежно-розовые розы в фирменной коробке с ручкой — готовый жест-впечатление, который удобно нести и не нужно ставить в вазу сразу. Коробку подберём под количество.",
    flowers: ["Роза"],
    stems: {
      perStem: 298,
      options: [15, 19, 25, 29, 33, 51],
      photoCount: 51,
      // 15–25 шт — коробка L (+360 ₽), 29–51 шт — XL (+420 ₽).
      packaging: { 15: 360, 19: 360, 25: 360, 29: 420, 33: 420, 51: 420 },
    },
    formCategory: "Букет-гигант",
    image: "/images/detail/roza-51-korobka.jpg",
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
  return prettyPrice(qty * stems.perStem + (stems.packaging?.[qty] ?? 0));
}

export const products: Product[] = raw.map((p) => ({
  ...p,
  price: p.stems ? stemTotal(p.stems, p.stems.options[0]) : (p.price ?? 0),
}));

/** «7 500 ₽» with a narrow no-break space as the thousands separator. */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat("ru-RU").format(value) + " ₽";
}
