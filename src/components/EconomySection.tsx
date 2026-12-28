import {
  Anchor,
  Briefcase,
  Factory,
  Store,
  Truck,
  Warehouse,
} from 'lucide-react';
import {
  COURSE_IMAGES,
  ECONOMY_SECTORS,
  type EconomySector,
} from '../data/courseData';
import { SafeImage } from './SafeImage';

function SectorIcon({ name }: { name: EconomySector['iconName'] }) {
  const iconProps = {
    className: 'h-5 w-5 text-[#1D56A3]',
    strokeWidth: 1.8,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'anchor':
      return <Anchor {...iconProps} />;
    case 'truck':
      return <Truck {...iconProps} />;
    case 'briefcase':
      return <Briefcase {...iconProps} />;
    case 'warehouse':
      return <Warehouse {...iconProps} />;
    case 'factory':
      return <Factory {...iconProps} />;
    case 'store':
      return <Store {...iconProps} />;
  }
}

export function EconomySection() {
  return (
    <section
      id="setor"
      className="border-b border-slate-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#B8913E] uppercase">
              Um setor presente em toda a economia
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.18] tracking-tight text-[#0B1F3A]">
              A logística está presente em quase todas as empresas
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.7] text-slate-600 sm:text-base">
              Desde os grandes portos de Portugal até aos supermercados, empresas
              industriais, transportadoras e centros de distribuição, a logística
              é essencial para garantir que os produtos chegam ao destino certo,
              na quantidade certa e no momento certo.
            </p>
          </div>
        </div>

        {/* Galeria fotográfica assimétrica de Portugal: Porto de Leixões e Corredor Setúbal-Sines */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <figure className="overflow-hidden rounded-xl border border-slate-200 bg-[#F7F9FC] lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <SafeImage
                src={COURSE_IMAGES.portoLeixoes.src}
                alt={COURSE_IMAGES.portoLeixoes.alt}
                fallbackLabel={COURSE_IMAGES.portoLeixoes.caption}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-slate-200 px-5 py-3.5 text-xs text-slate-600">
              <span className="font-semibold text-[#0B1F3A]">
                Porto de Leixões
              </span>
              <span className="text-right">
                Terminal de contentores e expedição rodoviária
              </span>
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-xl border border-slate-200 bg-[#F7F9FC] lg:col-span-5">
            <div className="aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:h-[calc(100%-45px)]">
              <SafeImage
                src={COURSE_IMAGES.corredorSetubal.src}
                alt={COURSE_IMAGES.corredorSetubal.alt}
                fallbackLabel={COURSE_IMAGES.corredorSetubal.caption}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-slate-200 px-5 py-3.5 text-xs text-slate-600">
              <span className="font-semibold text-[#0B1F3A]">
                Setúbal e Sines
              </span>
              <span className="text-right">
                Eixo rodoviário de mercadorias
              </span>
            </figcaption>
          </figure>
        </div>

        {/* 6 áreas de atuação com divisores discretos e sem excesso de caixas aninhadas */}
        <div className="mt-14 grid gap-x-8 gap-y-10 border-t border-slate-200 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {ECONOMY_SECTORS.map((sector) => (
            <div key={sector.id} className="flex flex-col">
              <div className="flex items-center gap-3">
                <SectorIcon name={sector.iconName} />
                <h3 className="text-base font-bold tracking-tight text-[#0B1F3A]">
                  {sector.title}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-[1.65] text-slate-600">
                {sector.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
