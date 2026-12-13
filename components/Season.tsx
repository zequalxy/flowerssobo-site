import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";

export function Season() {
  return (
    <section id="season" className="relative scroll-mt-24 pt-16 md:pt-24 lg:pt-32">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-5 md:grid-cols-[44fr_56fr] md:gap-12 md:px-10 lg:gap-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem]">
            <Image
              src="/images/december/lukovitsy_blok_vertikalnoe_celikom.jpg"
              alt="Красные амариллисы в стеклянной вазе и луковицы в бархате на бетонном кубе"
              width={1449}
              height={2576}
              sizes="(min-width: 1200px) 458px, (min-width: 768px) 39vw, calc(100vw - 40px)"
              className="h-auto w-full"
            />
            <div className="absolute left-4 top-4 flex items-center gap-2.5 rounded-full border border-white/15 bg-black/55 px-4 py-2.5 text-xs font-medium tracking-wide text-white backdrop-blur-md">
              <span className="size-2 rounded-full bg-sage" />
              Сезон амариллиса
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">Сезон</p>
            <h2 className="mt-4 text-[clamp(1.75rem,9.25vw,2.25rem)] leading-[1.1] tracking-tight text-balance lg:text-5xl">
              <span className="sm:hidden">Луковицы, которые цветут сами</span>
              <span className="hidden sm:inline">
                Амариллис, который зацветёт у вас дома
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-balance text-lg font-medium leading-snug text-ink md:text-xl">
              Луковицы амариллиса в воске
            </p>
            <p className="mt-5 max-w-xl text-pretty leading-relaxed text-muted">
              Луковица в восковой оболочке уже хранит всё, что нужно для цветения.
              Её не нужно поливать, сажать в землю и подкармливать. Достаточно
              поставить её в светлое тёплое место и иногда поворачивать, чтобы
              стебель рос ровно.
            </p>
            <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted">
              Через три-четыре недели луковица выпускает цветонос с крупными
              красными цветами. Мы одеваем луковицы в бархат и вязаные «свитера»,
              так что они сразу готовы стать подарком к Новому году или просто так.
            </p>
            <p className="mt-5 font-semibold text-ink">
              от 3 300 ₽ за луковицу
            </p>
            <a
              href="#product-amaryllis-bulb"
              aria-haspopup="dialog"
              className="group mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-rose transition-colors hover:text-rose-deep"
            >
              Выбрать луковицы
              <ArrowRight
                size={16}
                weight="bold"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
