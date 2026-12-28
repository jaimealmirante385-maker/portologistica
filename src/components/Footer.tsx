import { SITE_CONFIG } from '../config/siteConfig';

export type LegalDocType = 'termos' | 'privacidade' | null;

interface FooterProps {
  onOpenLegal: (type: Exclude<LegalDocType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071427] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-[var(--font-display)] text-lg font-bold tracking-tight text-white">
              {SITE_CONFIG.brandName}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              Formação online direcionada ao mercado de Portugal nas áreas de
              logística, compras, aprovisionamento, gestão de stocks e
              distribuição.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.1em] text-[#CBA85A] uppercase">
              Navegação
            </p>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <a href="#setor" className="transition-colors hover:text-white">
                  O Setor
                </a>
              </li>
              <li>
                <a href="#modulos" className="transition-colors hover:text-white">
                  Os 9 Módulos
                </a>
              </li>
              <li>
                <a href="#competencias" className="transition-colors hover:text-white">
                  Competências
                </a>
              </li>
              <li>
                <a href="#para-quem" className="transition-colors hover:text-white">
                  Para Quem
                </a>
              </li>
              <li>
                <a href="#perguntas" className="transition-colors hover:text-white">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.1em] text-[#CBA85A] uppercase">
              {SITE_CONFIG.organizer.label}
            </p>
            <p className="mt-3.5 text-sm font-medium text-white">
              {SITE_CONFIG.organizer.name}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {SITE_CONFIG.organizer.note}
            </p>
            <p className="mt-2.5 text-xs text-slate-300">
              Contacto: {SITE_CONFIG.organizer.contactEmail}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_CONFIG.brandName}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('termos')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Condições da Formação
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacidade')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Privacidade e Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
