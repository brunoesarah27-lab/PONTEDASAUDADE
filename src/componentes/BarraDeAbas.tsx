import { linkDaTela, type Tela } from '../navegacao';

const abas: { tela: Tela; nome: string; icone: string }[] = [
  { tela: 'inicio', nome: 'Início', icone: 'M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z' },
  {
    tela: 'mapa',
    nome: 'Mapa',
    icone: 'M12 21 C7 15 5 12.5 5 9.5 A7 7 0 0 1 19 9.5 C19 12.5 17 15 12 21 Z M12 7.5 V11.5 M10 9.5 H14',
  },
  { tela: 'lojas', nome: 'Lojas', icone: 'M5 8 H19 L20 20 H4 Z M9 8 V7 A3 3 0 0 1 15 7 V8' },
  { tela: 'roteiro', nome: 'Roteiro', icone: 'M9 6 H20 M9 12 H20 M9 18 H20 M4 6 H4.5 M4 12 H4.5 M4 18 H4.5' },
  { tela: 'ofertas', nome: 'Ofertas', icone: 'M4 4 H12 L20 12 L12 20 L4 12 Z M8 8 H8.5' },
];

export function BarraDeAbas({ tela }: { tela: Tela }) {
  return (
    <nav className="abas" aria-label="Principal">
      {abas.map((aba) => (
        <a key={aba.tela} href={linkDaTela(aba.tela)} aria-current={aba.tela === tela ? 'page' : undefined}>
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={aba.icone} />
          </svg>
          {aba.nome}
        </a>
      ))}
    </nav>
  );
}
