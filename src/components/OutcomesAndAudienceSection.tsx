import { Check, Laptop, Smartphone, Wifi } from 'lucide-react';
import {
  COURSE_IMAGES,
  LEARNING_OUTCOMES,
  STUDY_HIGHLIGHTS,
  TARGET_AUDIENCE,
} from '../data/courseData';
import { SafeImage } from './SafeImage';

export function OutcomesAndAudienceSection() {
  return (
    <>
      {/* Secção 7: O que poderá conquistar */}
      <section
        id="competencias"
        className="border-b border-slate-200 bg-white py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#B8913E] uppercase">
                Resultados da Aprendizagem
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.18] tracking-tight text-[#0B1F3A]">
                Desenvolva competências que podem fazer a diferença na sua carreira
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-slate-600 sm:text-base">
                Esta formação foi desenhada para lhe proporcionar bases sólidas e
                aplicáveis às funções de compras, aprovisionamento, gestão de
                stocks, armazém e coordenação de transportes.
              </p>

              <ul className="mt-8 divide-y divide-slate-100 border-y border-slate-200">
                {LEARNING_OUTCOMES.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3.5 py-3.5 text-sm font-medium text-slate-800 sm:text-[15px]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1D56A3]"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <figure className="h-full overflow-hidden rounded-xl border border-slate-200 bg-[#F7F9FC]">
                <div className="aspect-[4/3] w-full overflow-hidden lg:h-[calc(100%-48px)] lg:aspect-auto">
                  <SafeImage
                    src={COURSE_IMAGES.equipaLisboa.src}
                    alt={COURSE_IMAGES.equipaLisboa.alt}
                    fallbackLabel={COURSE_IMAGES.equipaLisboa.caption}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="border-t border-slate-200 px-5 py-3.5 text-xs text-slate-600">
                  {COURSE_IMAGES.equipaLisboa.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Secção 8: Para quem é esta formação? */}
      <section
        id="para-quem"
        className="bg-[#0B1F3A] py-20 text-white lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#CBA85A] uppercase">
              Público-Alvo
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.18] tracking-tight text-white">
              Para quem é esta formação?
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-slate-300 sm:text-base">
              Um percurso acessível e rigoroso, adequado tanto a quem dá os
              primeiros passos na área como a quem procura consolidar métodos de
              trabalho no mercado português.
            </p>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-10 border-t border-white/15 pt-12 sm:grid-cols-2 lg:grid-cols-3">
            {TARGET_AUDIENCE.map((item) => (
              <div
                key={item.number}
                className="flex flex-col border-b border-white/10 pb-6 sm:border-b-0 sm:pb-0"
              >
                <span className="font-[var(--font-mono)] text-xs font-medium text-[#CBA85A] tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-3 text-base font-bold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secção 9: Aprenda onde e quando quiser */}
      <section className="border-b border-slate-200 bg-[#F7F9FC] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <figure className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="aspect-[4/3] w-full overflow-hidden lg:h-[calc(100%-48px)] lg:aspect-auto">
                  <SafeImage
                    src={COURSE_IMAGES.estudoOnline.src}
                    alt={COURSE_IMAGES.estudoOnline.alt}
                    fallbackLabel={COURSE_IMAGES.estudoOnline.caption}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="border-t border-slate-200 px-5 py-3.5 text-xs text-slate-600">
                  {COURSE_IMAGES.estudoOnline.caption}
                </figcaption>
              </figure>
            </div>

            <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#B8913E] uppercase">
                Flexibilidade Total
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.18] tracking-tight text-[#0B1F3A]">
                Aprenda onde e quando quiser
              </h2>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-2">
                  <Laptop className="h-4 w-4 text-[#1D56A3]" aria-hidden="true" />
                  Computador
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="inline-flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-[#1D56A3]" aria-hidden="true" />
                  Telemóvel e tablet
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="inline-flex items-center gap-2">
                  <Wifi className="h-4 w-4 text-[#1D56A3]" aria-hidden="true" />
                  Acesso online
                </span>
              </div>

              <dl className="mt-8 space-y-5 border-t border-slate-200 pt-7">
                {STUDY_HIGHLIGHTS.map((highlight) => (
                  <div key={highlight.title} className="grid gap-1 sm:grid-cols-12 sm:gap-4">
                    <dt className="text-sm font-bold text-[#0B1F3A] sm:col-span-5">
                      {highlight.title}
                    </dt>
                    <dd className="text-sm leading-relaxed text-slate-600 sm:col-span-7">
                      {highlight.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
