import { corDaCategoria, lojas } from './lojas';

export type Vista = 'chegar' | 'lojas';
export type Ponto = readonly [x: number, y: number];

/** Área desenhada em TracadoMapa (1 unidade = 0,55 m). */
export const area = { largura: 870, altura: 1230, topo: 170 };

/** Centro da vista "Lojas de perto" quando nenhuma loja está escolhida. */
export const centroInicial: Ponto = [470, 800];

// Lojas vizinhas foram afastadas alguns metros para caber o número.
// A ordem define a numeração. A Art Íntima fica fora do desenho.
export const posicoes: Record<string, Ponto> = {
  tie: [60, 305],
  cbs1: [84, 392],
  emporio: [60, 424],
  brites: [362, 690],
  foligno: [390, 674],
  farmacia: [413, 758],
  ccm: [484, 742],
  cbs2: [463, 778],
  maria: [436, 786],
  chelles: [440, 814],
  mimar: [467, 836],
  cm: [540, 835],
  graca: [234, 844],
  suspiro: [465, 882],
  ronan: [482, 1014],
  serra: [432, 1123],
  celeiro: [470, 1256],
  beijos: [611, 1357],
  madfire: [656, 734],
  novafri: [650, 766],
};

export const pinos = Object.entries(posicoes).map(([id, ponto], i) => {
  const loja = lojas.find((l) => l.id === id);
  if (!loja) throw new Error(`Pino sem loja: ${id}`);
  return { id, ponto, numero: i + 1, nome: loja.nome, cor: corDaCategoria[loja.categoria] };
});

interface NomeDeRua {
  texto: string;
  ponto: Ponto;
  angulo: number;
  cor?: string;
}

const suave = '#6a4552';

export const nomesDeRua: Record<Vista, NomeDeRua[]> = {
  chegar: [
    { texto: 'Av. Ana Barbosa Moreira', ponto: [452, 392], angulo: -33 },
    { texto: 'R. Álvares de Azevedo', ponto: [132, 342], angulo: 88 },
    { texto: 'Rodoviária\nSul', ponto: [482, 612], angulo: 0, cor: suave },
    { texto: 'Rua principal (RJ-116)', ponto: [672, 1130], angulo: 0 },
  ],
  lojas: [
    { texto: 'Av. Ana Barbosa Moreira', ponto: [468, 402], angulo: -34 },
    { texto: 'Av. Ana Barbosa Moreira', ponto: [782, 665], angulo: -54 },
    { texto: 'R. Álvares de Azevedo', ponto: [112, 330], angulo: 84 },
    { texto: 'R. Ver. José\nMartins da Costa', ponto: [552, 748], angulo: 0 },
    { texto: 'Av. Manoel Carneiro\nde Menezes', ponto: [570, 1040], angulo: 0 },
    { texto: 'RJ-116', ponto: [512, 1160], angulo: 0 },
    { texto: 'Rodoviária Sul', ponto: [480, 612], angulo: 0, cor: suave },
    { texto: 'R. Felipe Camarão', ponto: [316, 1110], angulo: 88, cor: suave },
    { texto: 'R. José Pedro Ferreira', ponto: [792, 892], angulo: -72, cor: suave },
    { texto: 'Rio Santo Antônio', ponto: [652, 590], angulo: -68, cor: '#1f5f68' },
  ],
};

/** Etiquetas pretas sobre o mapa; todas abrem a ficha da parada de ônibus. */
export const avisos: Record<Vista, { texto: string; ponto: Ponto; deslocamento: string }[]> = {
  chegar: [
    { texto: '1 Entrar', ponto: [560, 950], deslocamento: '0%' },
    { texto: '2 Parar', ponto: [490, 446], deslocamento: '0%' },
    { texto: '3 Sair', ponto: [205, 545], deslocamento: '-60%' },
  ],
  lojas: [{ texto: 'Parada de ônibus', ponto: [458, 446], deslocamento: '-50%' }],
};
