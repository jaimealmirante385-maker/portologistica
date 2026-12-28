/**
 * Configuração central da página de vendas.
 * Altere apenas os campos abaixo antes de publicar em produção.
 */
export const SITE_CONFIG = {
  brandName: 'Atlântico Logística',
  courseTitle: 'Curso Completo de Logística e Procurement',
  price: {
    value: 9.0,
    formatted: '9,00 €',
    currency: 'EUR',
  },

  /**
   * URL do checkout externo.
   * Todos os botões de compra da página redirecionam para este endereço.
   * Exemplo: 'https://checkout.seusistema.pt/logistica-procurement'
   */
  checkoutUrl: 'https://checkout.escalepay.com/5220279',

  /**
   * Identificador do Pixel da Meta (apenas dígitos).
   * Quando preenchido, ativa automaticamente:
   * - PageView (carregamento da página)
   * - InitiateCheckout (clique em qualquer botão de compra)
   * - Purchase (exclusivamente após confirmação efetiva da compra via URL ou callback)
   */
  metaPixelId: '2619824638528761',

  /**
   * Identificação do responsável pela formação (Secção de Transparência).
   * Atualize com os dados definitivos antes da publicação.
   */
  organizer: {
    label: 'Equipa Responsável pela Formação',
    name: 'Atlântico Logística — Formação Online',
    note: 'Identificação legal completa do formador/entidade apresentada igualmente no processo de checkout e no recibo da compra.',
    contactEmail: 'contacto@seu-dominio.pt',
  },

  /**
   * Parâmetros de URL utilizados pela plataforma de checkout para confirmar pagamento.
   * Exemplo de URL de retorno após pagamento aprovado:
   * https://seusite.pt/?compra=confirmada&tx=ID_DA_TRANSACAO
   */
  purchaseConfirmation: {
    queryParam: 'compra',
    expectedValue: 'confirmada',
    transactionIdParam: 'tx',
  },
} as const;
