import { CheckCircle2, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface PurchaseConfirmationBannerProps {
  transactionId: string;
  onDismiss: () => void;
}

/**
 * Faixa apresentada apenas quando o checkout externo redireciona de volta
 * com confirmação efetiva de compra (ex.: ?compra=confirmada&tx=ID).
 */
export function PurchaseConfirmationBanner({
  transactionId,
  onDismiss,
}: PurchaseConfirmationBannerProps) {
  return (
    <div
      role="status"
      className="border-b border-[#164482] bg-[#0B1F3A] text-white"
    >
      <div className="mx-auto flex max-w-6xl items-start justify-between gap-4 px-4 py-4 sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-start gap-3 sm:items-center">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#CBA85A] sm:mt-0"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed">
            <strong className="font-semibold text-white">
              Compra confirmada.
            </strong>{' '}
            Obrigado pela sua inscrição no {SITE_CONFIG.courseTitle} (ref.{' '}
            <span className="font-mono text-xs text-[#CBA85A]">
              {transactionId}
            </span>
            ). Consulte o seu correio eletrónico para aceder às vídeo-aulas.
          </p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fechar confirmação"
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
