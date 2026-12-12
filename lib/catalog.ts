export type Category = {
  slug: string;
  title: string;
  blurb: string;
  image: string;
  /** Pre-fills the order form when a card is clicked. */
  formValue: string;
  /** Для раскрытой карточки используем исходный снимок без повторной обрезки. */
  detailImage?: string;
  detailSize: [width: number, height: number];
  orderLabel?: string;
  /** Full-width banner (spans all columns) — drives a wider `next/image` sizes. */
  wide?: boolean;
  /** Full-width только на мобильном — иначе next/image просит картинку под 50vw и мылит её. */
  wideOnMobile?: boolean;
};

/**
 * Карточки идут в порядке чтения. Раскладка на разных экранах — в Categories.tsx.
 */
export const categories: Category[] = [
  {
    slug: "mono",
    title: "Моно",
    blurb: "Один сорт, чистая форма и акцент на сам цветок.",
    image: "/images/december/01_mono.jpg",
    detailSize: [1449, 805],
    formValue: "Монобукет",
  },
  {
    slug: "custom",
    title: "Кастомный",
    blurb: "Соберём под вас: по оттенкам, настроению, формату и бюджету.",
    image: "/images/december/02_kastomny_vertikalnaya.jpg",
    detailSize: [1300, 1494],
    formValue: "Кастомный букет",
  },
  {
    slug: "interior",
    title: "Интерьерный",
    blurb: "Композиции для дома, ресторана, лобби отеля или офиса, собранные под стилистику пространства.",
    image: "/images/december/03_interierny.jpg",
    detailSize: [1932, 1073],
    formValue: "Интерьерная композиция",
  },
  {
    slug: "wreath",
    title: "Венок",
    blurb: "Соберём венок из живой хвои и подберём ленты и декор под ваш интерьер.",
    image: "/images/december/04_venok.jpg",
    detailSize: [1449, 805],
    formValue: "Венок",
    orderLabel: "Заказать венок",
  },
  {
    slug: "vases",
    title: "Вазы ручной работы",
    blurb: "Поможем подобрать керамическую вазу под ваш букет или интерьер.",
    image: "/images/december/05_vazy_vertikalnaya.jpg",
    detailSize: [1449, 1990],
    formValue: "Вазы ручной работы",
    orderLabel: "Подобрать вазу",
  },
  {
    slug: "bulbs",
    title: "Луковицы амариллиса в воске",
    blurb: "Амариллисы в бархате и вязаных свитерах зацветут у вас дома без воды и земли.",
    image: "/images/december/06_lukovitsy.jpg",
    detailSize: [720, 560],
    formValue: "Луковицы",
    orderLabel: "Заказать луковицы",
  },
  {
    slug: "jute",
    title: "Джутовые котомки",
    blurb: "Цветы в плетёном джутовом кашпо — готовый подарок, ваза не нужна.",
    image: "/images/december/07_dzhutovye_kotomki.jpg",
    detailSize: [1404, 1092],
    formValue: "Цветы в джутовой котомке",
    wideOnMobile: true,
  },
  {
    slug: "business",
    title: "Цветы для бизнеса",
    blurb: "Поставки свежих цветов для компаний, мероприятий и оформления на специальных условиях.",
    image: "/images/catalog/business.jpg",
    detailImage: "/images/detail/cat-business.jpg",
    detailSize: [1080, 1350],
    formValue: "Цветы для бизнеса",
    wide: true,
  },
];

/** Options for the order form's «что нужно» select. */
export const categoryOptions: string[] = [
  ...categories.map((c) => c.formValue),
  "Букет-гигант", // «Роза в коробке» из витрины по-прежнему относится к этой категории.
  "Не определился — нужен совет флориста",
];

