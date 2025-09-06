import type * as React from 'react';

export interface SuccessKeyItem {
  slug: string;
  title: string;
  subtitle: string;
  price: string;
  badge?: {
    text: string;
    variant: 'default' | 'secondary' | 'destructive' | 'outline';
    icon?: React.ReactNode;
  };
  checkoutUrl: string;
  icon: string;
  imageUrl: string;
  imageAlt: string;
}

export const successKeyItems: SuccessKeyItem[] = [
  {
    slug: 'primeira-venda-48h',
    title: 'Primeira Venda em 48h',
    subtitle: 'Faça sua primeira venda em 2 dias.',
    price: '4,99',
    badge: { text: 'Mais vendido', variant: 'default' },
    checkoutUrl: 'https://www.ggcheckout.com/checkout/v2/pFRxRb0fZMzGXLRCSI6x',
    icon: '🥇',
    imageUrl: 'https://i.postimg.cc/QCHsx1c5/Whisk-039fa9cfba.jpg',
    imageAlt: 'Imagem do produto Primeira Venda em 48h',
  },
  {
    slug: 'mensagem-secreta-pix',
    title: 'Mensagem Secreta do PIX',
    subtitle: 'O script que faz o cliente pagar na hora.',
    price: '8,75',
    badge: { text: 'Recomendado', variant: 'secondary' },
    checkoutUrl: 'https://www.ggcheckout.com/checkout/v2/F8lgIysU3Gt9SxLuPXMD',
    icon: '⭐',
    imageUrl: 'https://i.postimg.cc/vZRMb1Tg/Whisk-a7fa729a79.jpg',
    imageAlt: 'Imagem do produto Mensagem Secreta do PIX',
  },
  {
    slug: 'lista-100-pecas',
    title: 'Lista de 100 Peças que Vendem o Ano Todo',
    subtitle: '100 peças que mais vendem o ano inteiro.',
    price: '9,90',
    checkoutUrl: 'https://www.ggcheckout.com/checkout/v2/tsUu4uNA5BSueBTJkdVW',
    icon: '📜',
    imageUrl: 'https://i.postimg.cc/QN1ZS80j/Whisk-3484845323.jpg',
    imageAlt: 'Imagem do produto Lista de 100 Peças que Vendem o Ano Todo',
  },
  {
    slug: 'combo-moldes-rapidos',
    title: 'Combo de Moldes Rápidos (Peças em até 2h)',
    subtitle: 'Projetos express para vender muito em pouco tempo.',
    price: '9,90',
    checkoutUrl: 'https://www.ggcheckout.com/checkout/v2/gUA6EXtGDHqlalOvNqVv',
    icon: '⚡️',
    imageUrl: 'https://i.postimg.cc/6pHkTy5f/Whisk-feb9085671.jpg',
    imageAlt: 'Imagem do produto Combo de Moldes Rápidos',
  },
  {
    slug: 'agenda-1000-reais',
    title: 'Agenda dos R$1.000 em 30 Dias',
    subtitle: 'Seu roteiro para bater R$1.000 no 1º mês.',
    price: '6,99',
    checkoutUrl: 'https://www.ggcheckout.com/checkout/v2/D5wa7bBjkpERDCubmq4k',
    icon: '🗓️',
    imageUrl: 'https://i.postimg.cc/kGdZLSfq/Whisk-ec323b3d19.jpg',
    imageAlt: 'Imagem do produto Agenda dos R$1.000 em 30 Dias',
  },
];
