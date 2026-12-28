import { ArrowRight, Check, CreditCard, MailCheck, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface PricingSectionProps {
  onCheckoutClick: (source: string) => void;
}

const INCLUDED_ITEMS = [
  'Curso completo de Logística e Procurement',
  '9 módulos de aprendizagem estruturados',
  'Vídeo-aulas gravadas',
  'Formação 100% online',
  'Acesso através do telemóvel ou computador',
  'Estude ao seu próprio ritmo',
];

const TRUST_STEPS = [
  {
    icon: ShieldCheck,
    title: 'Conteúdo transparente',
    description:
      'Todos os 9 módulos e tópicos da formação estão apresentados de forma clara antes da inscrição.',
  },
  {
    icon: CreditCard,
    title: 'Pagamento único e claro',
    description:
      'O valor de 9,00 € é processado diretamente na página segura de checkout externo.',
  },
  {
    icon: MailCheck,
    title: 'Instruções por e-mail',
    description:
      'Após a confirmação efetiva do pagamento, recebe os dados de acesso no seu correio eletrónico.',
  },
];

export function PricingSection({ onCheckoutClick }: PricingSectionProps) {
  return (
    <section
      id="inscricao"
      className="border-b border-slate-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#0B1F3A] bg-[#0B1F3A] text-white">
          <div className="grid lg:grid-cols-12">
            {/* Lado esquerdo: Proposta e inclusões */}
            <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#CBA85A] uppercase">
                Preço Especial de Lançamento
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.16] tracking-tight text-white">
                Comece hoje a investir nas suas competências profissionais
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-slate-300">
                Aceda à formação completa de Logística e Procurement por um valor
                único e acessível, pensado para que possa aprender com rigor e
                sem complicações.
              </p>

              <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {INCLUDED_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-white/95"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#CBA85A]"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lado direito: Bloco de preço único + CTA principal */}
            <div className="flex flex-col justify-center border-t border-white/15 bg-[#071427] p-7 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-12">
              <p className="text-xs font-medium tracking-wide text-slate-300 uppercase">
                Pagamento único
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-[var(--font-mono)] text-5xl font-medium tracking-tight text-white tabular-nums sm:text-6xl">
                  {SITE_CONFIG.price.formatted}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-300">
                Sem mensalidades ou encargos adicionais apresentados nesta página.
              </p>

              <button
                type="button"
                onClick={() => onCheckoutClick('pricing')}
                className="mt-8 inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#CBA85A] px-6 py-4 text-sm font-bold tracking-wide text-[#071427] transition-all duration-200 hover:bg-[#d8b86d] active:scale-[0.99]"
              >
                <span>QUERO GARANTIR O MEU ACESSO</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-slate-400">
                Será encaminhado para a página externa de checkout seguro para
                concluir o pagamento e consultar os métodos disponíveis em Portugal.
              </p>
            </div>
          </div>
        </div>

        {/* Elementos objetivos de confiança (sem testemunhos ou selos inventados) */}
        <div className="mt-12 grid gap-8 border-t border-slate-200 pt-10 md:grid-cols-3">
          {TRUST_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="flex items-start gap-3.5">
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1D56A3]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
