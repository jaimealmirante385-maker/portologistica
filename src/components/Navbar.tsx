import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface NavbarProps {
  onCheckoutClick: (source: string) => void;
}

const NAV_LINKS = [
  { href: '#setor', label: 'O Setor' },
  { href: '#modulos', label: 'Módulos' },
  { href: '#competencias', label: 'Competências' },
  { href: '#para-quem', label: 'Para Quem' },
  { href: '#perguntas', label: 'Perguntas' },
];

export function Navbar({ onCheckoutClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zona 1: Wordmark em linha única */}
        <a
          href="#topo"
          className="shrink-0 whitespace-nowrap font-[var(--font-display)] text-lg font-bold tracking-tight text-[#0B1F3A] transition-colors hover:text-[#1D56A3]"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Zona 2: 5 ligações concisas em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-[#B8913E] hover:text-[#0B1F3A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação principal única */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onCheckoutClick('navbar')}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#1D56A3] md:inline-flex md:min-h-[40px] md:items-center"
          >
            Garantir Acesso
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0B1F3A] transition-colors hover:bg-slate-50 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu móvel */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 md:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-slate-100 text-sm font-medium text-slate-700 hover:text-[#0B1F3A]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onCheckoutClick('navbar_mobile');
            }}
            className="mt-4 flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#0B1F3A] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D56A3]"
          >
            Quero Garantir o Meu Acesso — {SITE_CONFIG.price.formatted}
          </button>
        </div>
      )}
    </header>
  );
}
