import { useEffect } from 'react';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface CheckoutNoticeModalProps {
  open: boolean;
  onClose: () => void;
  sourceLabel: string;
}

/**
 * Aviso apresentado exclusivamente enquanto o endereço de checkout externo
 * não estiver preenchido em src/config/siteConfig.ts.
 * Não recolhe dados pessoais nem substitui o checkout real.
 */
export function CheckoutNoticeModal({
  open,
  onClose,
  sourceLabel,
}: CheckoutNoticeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071427]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-notice-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5 text-[#0B1F3A]">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#B8913E]" aria-hidden="true" />
            <h3
              id="checkout-notice-title"
              className="text-lg font-bold tracking-tight"
            >
              Ligação de checkout pronta a configurar
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar aviso"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          O botão selecionado ({sourceLabel}) registou o evento{' '}
          <span className="font-mono text-xs font-medium text-[#0B1F3A]">
            InitiateCheckout
          </span>{' '}
          para o Pixel da Meta e está preparado para encaminhar o visitante para
          o seu checkout externo no valor único de{' '}
          <strong className="font-semibold text-[#0B1F3A] tabular-nums">
            {SITE_CONFIG.price.formatted}
          </strong>
          .
        </p>

        <div className="mt-5 rounded-lg border border-slate-200 bg-[#F7F9FC] p-4 text-sm text-slate-700">
          <p className="font-semibold text-[#0B1F3A]">
            Para ativar o redirecionamento real:
          </p>
          <p className="mt-1.5 leading-relaxed">
            Insira o endereço da sua plataforma de pagamento no campo{' '}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#1D56A3]">
              checkoutUrl
            </code>{' '}
            e o seu ID do Pixel da Meta em{' '}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#1D56A3]">
              metaPixelId
            </code>{' '}
            no ficheiro{' '}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-800">
              src/config/siteConfig.ts
            </code>
            .
          </p>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D56A3]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Compreendi
          </button>
        </div>
      </div>
    </div>
  );
}
