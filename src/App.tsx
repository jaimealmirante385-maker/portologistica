import { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CheckoutNoticeModal } from './components/CheckoutNoticeModal';
import { EconomySection } from './components/EconomySection';
import { FaqSection } from './components/FaqSection';
import { Footer, type LegalDocType } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ModulesSection } from './components/ModulesSection';
import { Navbar } from './components/Navbar';
import { OutcomesAndAudienceSection } from './components/OutcomesAndAudienceSection';
import { PricingSection } from './components/PricingSection';
import { PurchaseConfirmationBanner } from './components/PurchaseConfirmationBanner';
import { SITE_CONFIG } from './config/siteConfig';
import {
  detectConfirmedPurchaseFromUrl,
  trackInitiateCheckout,
  trackPageView,
  trackPurchaseIfConfirmed,
} from './utils/metaPixel';

const SOURCE_LABELS: Record<string, string> = {
  navbar: 'Garantir Acesso (Menu)',
  navbar_mobile: 'Garantir Acesso (Menu Móvel)',
  hero: 'QUERO COMEÇAR A APRENDER',
  pricing: 'QUERO GARANTIR O MEU ACESSO',
};

export default function App() {
  const [noticeSource, setNoticeSource] = useState<string | null>(null);
  const [confirmedTx, setConfirmedTx] = useState<string | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  useEffect(() => {
    trackPageView();

    const { confirmed, transactionId } = detectConfirmedPurchaseFromUrl();
    if (confirmed && transactionId) {
      trackPurchaseIfConfirmed(transactionId);
      setConfirmedTx(transactionId);
    }
  }, []);

  useEffect(() => {
    if (!legalDoc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalDoc(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [legalDoc]);

  const handleCheckoutClick = useCallback((source: string) => {
    trackInitiateCheckout(source);

    const url = SITE_CONFIG.checkoutUrl.trim();
    if (url.length > 0 && /^https?:\/\//i.test(url)) {
      window.setTimeout(() => {
        window.location.assign(url);
      }, 120);
      return;
    }

    setNoticeSource(SOURCE_LABELS[source] ?? source);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {confirmedTx && (
        <PurchaseConfirmationBanner
          transactionId={confirmedTx}
          onDismiss={() => setConfirmedTx(null)}
        />
      )}

      <Navbar onCheckoutClick={handleCheckoutClick} />

      <main>
        <HeroSection onCheckoutClick={handleCheckoutClick} />
        <EconomySection />
        <ModulesSection />
        <OutcomesAndAudienceSection />
        <PricingSection onCheckoutClick={handleCheckoutClick} />
        <FaqSection />
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      <CheckoutNoticeModal
        open={noticeSource !== null}
        onClose={() => setNoticeSource(null)}
        sourceLabel={noticeSource ?? ''}
      />

      {legalDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071427]/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                id="legal-modal-title"
                className="text-lg font-bold tracking-tight text-[#0B1F3A]"
              >
                {legalDoc === 'termos'
                  ? 'Condições da Formação'
                  : 'Privacidade e Cookies'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Fechar janela"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {legalDoc === 'termos' ? (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                <p>
                  A formação apresentada consiste num curso online composto por
                  9 módulos em vídeo-aulas gravadas, com valor único de{' '}
                  <strong className="text-[#0B1F3A] tabular-nums">
                    {SITE_CONFIG.price.formatted}
                  </strong>
                  .
                </p>
                <p>
                  Esta formação tem caráter exclusivamente educativo e de
                  desenvolvimento de competências. Não garante emprego,
                  contratação imediata ou nível salarial específico.
                </p>
                <p>
                  As condições contratuais completas, prazo de acesso e regras
                  de pagamento são apresentadas na página de checkout antes da
                  finalização da encomenda.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                <p>
                  Esta página não recolhe diretamente dados bancários ou
                  informações de cartão de pagamento. Todo o processamento é
                  efetuado pela plataforma externa de checkout configurada pelo
                  responsável pela formação.
                </p>
                <p>
                  Quando configurado pelo proprietário da página, pode ser
                  utilizado o Pixel da Meta para medição estatística dos eventos{' '}
                  <span className="font-mono text-xs text-[#0B1F3A]">
                    PageView
                  </span>
                  ,{' '}
                  <span className="font-mono text-xs text-[#0B1F3A]">
                    InitiateCheckout
                  </span>{' '}
                  e{' '}
                  <span className="font-mono text-xs text-[#0B1F3A]">
                    Purchase
                  </span>{' '}
                  (após confirmação efetiva da compra).
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-lg bg-[#0B1F3A] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D56A3]"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
