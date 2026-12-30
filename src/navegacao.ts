import { useSyncExternalStore } from 'react';

export const telas = ['inicio', 'mapa', 'lojas', 'roteiro', 'ofertas', 'cadastro'] as const;
export type Tela = (typeof telas)[number];

const telaAtual = (): Tela => {
  const nome = window.location.hash.replace(/^#\/?/, '');
  return telas.find((t) => t === nome) ?? 'inicio';
};

const assinar = (avisar: () => void) => {
  window.addEventListener('hashchange', avisar);
  return () => window.removeEventListener('hashchange', avisar);
};

/** A tela fica no endereço (#/mapa), então o botão voltar e links diretos funcionam. */
export const useTela = () => useSyncExternalStore(assinar, telaAtual);

export const linkDaTela = (tela: Tela) => `#/${tela}`;

export const irPara = (tela: Tela) => {
  window.location.hash = linkDaTela(tela);
};
