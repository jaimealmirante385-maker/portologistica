import { SITE_CONFIG } from '../config/siteConfig';

type FbqFunction = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: (...args: unknown[]) => void;
};

declare global {
  interface Window {
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
    __atlanticoMetaPixelInitialized?: boolean;
    __atlanticoMetaPageViewTracked?: boolean;
  }
}

const PURCHASE_DEDUP_KEY = 'atlantico_logistica_purchase_tracked_tx';

/**
 * Inicializa o Pixel da Meta apenas quando ainda não foi carregado no index.html
 * e existe um ID válido em SITE_CONFIG.
 */
export function initMetaPixel(): void {
  if (typeof window === 'undefined') return;
  if (window.__atlanticoMetaPixelInitialized && window.fbq) return;

  const pixelId = SITE_CONFIG.metaPixelId.trim();
  if (!pixelId) return;

  if (!window.fbq) {
    const n = function (...args: unknown[]) {
      if (n.callMethod) {
        n.callMethod(...args);
      } else {
        n.queue = n.queue ?? [];
        n.queue.push(args);
      }
    } as FbqFunction;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    window.fbq = n;
    window._fbq = n;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    const firstScript = document.getElementsByTagName('script')[0];
    if (firstScript?.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else {
      document.head.appendChild(script);
    }
  }

  window.fbq('init', pixelId);
  window.__atlanticoMetaPixelInitialized = true;
}

export function trackPageView(): void {
  if (typeof window === 'undefined') return;
  initMetaPixel();
  if (window.__atlanticoMetaPageViewTracked) return;
  if (window.fbq) {
    window.fbq('track', 'PageView');
    window.__atlanticoMetaPageViewTracked = true;
  }
}

export function trackInitiateCheckout(source: string): void {
  if (typeof window === 'undefined') return;
  initMetaPixel();
  if (window.fbq) {
    window.fbq('track', 'InitiateCheckout', {
      content_name: SITE_CONFIG.courseTitle,
      content_category: 'Formação Online',
      currency: SITE_CONFIG.price.currency,
      value: SITE_CONFIG.price.value,
      num_items: 1,
      button_source: source,
    });
  }
}

/**
 * Dispara o evento Purchase exclusivamente após confirmação efetiva da compra,
 * evitando duplicações através de sessionStorage.
 */
export function trackPurchaseIfConfirmed(transactionId: string): boolean {
  if (typeof window === 'undefined') return false;
  const cleanTx = transactionId.trim();
  if (!cleanTx) return false;

  const storageKey = `${PURCHASE_DEDUP_KEY}:${cleanTx}`;
  try {
    if (window.sessionStorage.getItem(storageKey) === '1') {
      return false;
    }
  } catch {
    // Se sessionStorage estiver indisponível, prossegue de forma segura.
  }

  initMetaPixel();
  if (window.fbq) {
    window.fbq(
      'track',
      'Purchase',
      {
        content_name: SITE_CONFIG.courseTitle,
        content_type: 'product',
        currency: SITE_CONFIG.price.currency,
        value: SITE_CONFIG.price.value,
        num_items: 1,
      },
      { eventID: cleanTx }
    );
  }

  try {
    window.sessionStorage.setItem(storageKey, '1');
  } catch {
    // Ignora erros de quota de armazenamento.
  }

  return true;
}

/**
 * Lê a URL atual para verificar se houve confirmação efetiva de compra
 * enviada pela plataforma de checkout externa.
 */
export function detectConfirmedPurchaseFromUrl(): { confirmed: boolean; transactionId: string | null } {
  if (typeof window === 'undefined') {
    return { confirmed: false, transactionId: null };
  }

  const params = new URLSearchParams(window.location.search);
  const status = params.get(SITE_CONFIG.purchaseConfirmation.queryParam);
  const tx = params.get(SITE_CONFIG.purchaseConfirmation.transactionIdParam);

  if (status === SITE_CONFIG.purchaseConfirmation.expectedValue && tx && tx.trim().length >= 3) {
    return { confirmed: true, transactionId: tx.trim() };
  }

  return { confirmed: false, transactionId: null };
}
