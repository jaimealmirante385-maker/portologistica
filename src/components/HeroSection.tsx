import { ArrowRight, Check } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { COURSE_IMAGES } from '../data/courseData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onCheckoutClick: (source: string) => void;
}

const HERO_BENEFITS = [
  'Formação 100% online.',
  'Aprenda ao seu próprio ritmo.',
  'Acesso através do telemóvel ou computador.',
];

const FACT_STRIP = [
  { label: 'Programa estruturado', value: '9 módulos' },
  { label: 'Formato das aulas', value: 'Vídeo-aulas gravadas' },
  { label: 'Dispositivos', value: 'Telemóvel e computador' },
  { label: 'Preço de lançamento', value: '9,00 € · Pagamento único' },
];

export function HeroSection({ onCheckoutClick }: HeroSectionProps) {
  return (
    <section id="topo" className="relative bg-[#071427] text-white">
      {/* Fotografia real do Porto de Lisboa com scrim medido para contraste WCAG AA+ */}
      <div className="relative min-h-[640px] w-full overflow-hidden lg:min-h-[680px]">
        <SafeImage
          src={COURSE_IMAGES.heroLisboa.src}
          alt={COURSE_IMAGES.heroLisboa.alt}
          loading="eager"
          fallbackLabel={COURSE_IMAGES.heroLisboa.caption}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071427]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071427] via-transparent to-[#071427]/35"
        />

        <div className="relative z-10 mx-auto flex min-h-[640px] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6 lg:min-h-[680px] lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#CBA85A] uppercase">
              Formação Profissional Online · Portugal
            </p>

            <h1 className="mt-4 text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-white">
              Domine a Logística e o Procurement e prepare-se para novas oportunidades profissionais
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.65] text-slate-200 sm:text-[17px]">
              Aprenda a gerir compras, negociar com fornecedores, controlar stocks e
              compreender toda a cadeia de abastecimento. Desenvolva competências
              essenciais para trabalhar num dos setores mais importantes da economia.
            </p>

            {/* Três benefícios visíveis */}
            <ul className="mt-7 grid gap-3 sm:grid-cols-1">
              {HERO_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 text-sm font-medium text-white/95 sm:text-[15px]"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-[#CBA85A]"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Preço de lançamento + CTA principal */}
            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
              <button
                type="button"
                onClick={() => onCheckoutClick('hero')}
                className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#CBA85A] px-7 py-3.5 text-sm font-bold tracking-wide text-[#071427] transition-all duration-200 hover:bg-[#d8b86d] active:scale-[0.99]"
              >
                <span>QUERO COMEÇAR A APRENDER</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <div className="flex flex-col border-t border-white/20 pt-3 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <span className="text-xs font-medium text-slate-300">
                  Preço de lançamento
                </span>
                <span className="mt-0.5 font-[var(--font-mono)] text-2xl font-medium tracking-tight text-white tabular-nums">
                  {SITE_CONFIG.price.formatted}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-10 text-xs text-slate-300/90 lg:mt-14">
            {COURSE_IMAGES.heroLisboa.caption}
          </p>
        </div>
      </div>

      {/* Faixa informativa de 4 colunas abaixo do herói */}
      <div className="border-t border-white/10 bg-[#0B1F3A]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-white/10 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
          {FACT_STRIP.map((item) => (
            <div key={item.label} className="px-4 py-5 sm:px-6 lg:px-7">
              <p className="text-xs font-medium text-slate-300">{item.label}</p>
              <p className="mt-1 font-[var(--font-display)] text-sm font-semibold text-white tabular-nums sm:text-base">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
