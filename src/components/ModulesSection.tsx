import { useState } from 'react';
import {
  BarChart3,
  Boxes,
  ChevronDown,
  Compass,
  Handshake,
  Layers,
  ShoppingCart,
  Table2,
  Truck,
  Warehouse,
} from 'lucide-react';
import {
  COURSE_IMAGES,
  COURSE_MODULES,
  MODULE_FILTERS,
  type CourseModule,
  type ModuleCategory,
} from '../data/courseData';
import { SafeImage } from './SafeImage';

function ModuleIcon({ name }: { name: CourseModule['iconName'] }) {
  const props = {
    className: 'h-5 w-5 text-[#1D56A3]',
    strokeWidth: 1.8,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'compass':
      return <Compass {...props} />;
    case 'shopping-cart':
      return <ShoppingCart {...props} />;
    case 'handshake':
      return <Handshake {...props} />;
    case 'boxes':
      return <Boxes {...props} />;
    case 'warehouse':
      return <Warehouse {...props} />;
    case 'truck':
      return <Truck {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'table':
      return <Table2 {...props} />;
    case 'bar-chart':
      return <BarChart3 {...props} />;
  }
}

export function ModulesSection() {
  const [activeFilter, setActiveFilter] = useState<ModuleCategory>('todos');
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const visibleModules =
    activeFilter === 'todos'
      ? COURSE_MODULES
      : COURSE_MODULES.filter((mod) => mod.category === activeFilter);

  const toggleModule = (id: number) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="modulos"
      className="border-b border-slate-200 bg-[#F7F9FC] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#B8913E] uppercase">
              Programa Curricular
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.18] tracking-tight text-[#0B1F3A]">
              O que vai aprender ao longo dos 9 módulos
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-slate-600 sm:text-base">
              Um percurso completo e estruturado, desde os fundamentos até ao
              controlo de custos e à aplicação prática em Excel. Selecione um
              módulo para consultar os conteúdos abordados.
            </p>
          </div>

          {/* Controlo segmentado funcional para filtrar por área */}
          <div
            role="tablist"
            aria-label="Filtrar módulos por área"
            className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-white p-1"
          >
            {MODULE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setExpandedId(null);
                  }}
                  className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3A]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grelha de módulos com numeração editorial e expansão acessível */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleModules.map((mod) => {
            const isOpen = expandedId === mod.id;
            return (
              <article
                key={mod.id}
                className={`flex flex-col rounded-xl border bg-white transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#1D56A3] shadow-sm'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-[var(--font-mono)] font-medium text-[#0B1F3A] tabular-nums">
                        Módulo {mod.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.categoryLabel}</span>
                    </div>
                    <ModuleIcon name={mod.iconName} />
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-[#0B1F3A]">
                    {mod.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-[1.65] text-slate-600">
                    {mod.summary}
                  </p>

                  <button
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    aria-expanded={isOpen}
                    aria-controls={`module-topics-${mod.id}`}
                    className="mt-5 flex min-h-[40px] w-full cursor-pointer items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-[#1D56A3] transition-colors hover:text-[#0B1F3A]"
                  >
                    <span>{isOpen ? 'Ocultar tópicos' : 'Ver tópicos principais'}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <ul
                      id={`module-topics-${mod.id}`}
                      className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-[13px] leading-relaxed text-slate-700"
                    >
                      {mod.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#B8913E]"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Interlúdio visual com fotografia real de armazém e equipa diversa em Portugal */}
        <figure className="mt-16 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="grid lg:grid-cols-12 lg:items-stretch">
            <div className="aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:h-full">
              <SafeImage
                src={COURSE_IMAGES.armazemPortugal.src}
                alt={COURSE_IMAGES.armazemPortugal.alt}
                fallbackLabel={COURSE_IMAGES.armazemPortugal.caption}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#B8913E] uppercase">
                Ligação à realidade operacional
              </p>
              <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-[#0B1F3A] sm:text-2xl">
                Processos claros utilizados em armazéns e centros de distribuição
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-slate-600 sm:text-[15px]">
                Os conteúdos dos módulos articulam a gestão administrativa de
                compras e inventários com as rotinas reais de receção,
                organização em estanteria, movimentação com empilhador e
                expedição de encomendas em Portugal.
              </p>
              <figcaption className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                {COURSE_IMAGES.armazemPortugal.caption}
              </figcaption>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
