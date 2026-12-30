export type Categoria = 'Lingerie' | 'Fitness' | 'Pijamas' | 'Pet' | 'Comer' | 'Serviços';
export type Filtro = Categoria | 'Todas';

export interface Local {
  id: string;
  nome: string;
  endereco: string;
  horario: string;
  /** Texto de busca ou coordenadas para o Google Maps. */
  busca: string;
  placeId?: string;
}

export interface Loja extends Local {
  categoria: Categoria;
  vende: string;
}

export const filtros: Filtro[] = ['Todas', 'Lingerie', 'Fitness', 'Pijamas', 'Pet', 'Comer', 'Serviços'];

export const corDaCategoria: Record<Categoria, string> = {
  Lingerie: '#c41e4a',
  Fitness: '#1c5145',
  Pijamas: '#96173d',
  Pet: '#8a5a00',
  Comer: '#1f6f78',
  Serviços: '#4a3a42',
};

const loja = (
  id: string,
  nome: string,
  categoria: Categoria,
  vende: string,
  endereco: string,
  horario: string,
  placeId: string,
): Loja => ({ id, nome, categoria, vende, endereco, horario, placeId, busca: `${nome} Ponte da Saudade Nova Friburgo` });

// Endereços e horários: Google Maps, dezembro de 2026. Falta confirmar com cada loja.
export const lojas: Loja[] = [
  loja('tie', 'Tie Lingerie', 'Lingerie', 'Lingerie', 'R. Álvares de Azevedo, 1352', 'Seg a sáb 9h às 18h, dom 10h às 16h', 'ChIJe9M5HVqKlwAR_udrFUvbNlI'),
  loja('cbs1', 'CBS Fitness Matriz', 'Fitness', 'Moda fitness', 'R. Álvares de Azevedo, 1452', 'Todos os dias, 8h às 19h', 'ChIJfQx2GraLlwARUKmZDmRXRjc'),
  loja('emporio', 'Empório da Moda Íntima', 'Lingerie', 'Moda íntima', 'R. Álvares de Azevedo, 316, loja 3', 'Todos os dias, 9h às 18h', 'ChIJFRqd00SKlwARAenmtZXsCnA'),
  loja('foligno', 'Fernanda Foligno', 'Pijamas', 'Pijamas e camisolas', 'Rodoviária Sul, R. Ver. José Martins da Costa, 163, loja 5', 'Seg a sáb 9h às 19h, dom 10h às 17h', 'ChIJYYniRUWKlwARB-_0sMQyxso'),
  loja('farmacia', 'Farmácia Ponte da Saúde', 'Serviços', 'Farmácia', 'R. Ver. José Martins da Costa, 176', 'Seg a sex 8h às 20h, sáb até 19h, dom 9h às 16h', 'ChIJV5JqGUKLlwAR-5JAwdCy_No'),
  loja('maria', 'Maria Bonitta', 'Lingerie', 'Lingerie', 'R. Ver. José Martins da Costa, 188', 'Seg a sáb 9h às 17h, dom 10h às 16h', 'ChIJTaS204aLlwAR8TmDkq-HVcc'),
  loja('cbs2', 'CBS Fitness Loja 2', 'Fitness', 'Moda fitness', 'R. Ver. José Martins da Costa, 188, loja 2', 'Seg a sáb 9h às 18h, dom 10h às 15h', 'ChIJ6ecVAuuLlwARJLCZQFkMahU'),
  loja('chelles', 'De Chelles', 'Lingerie', 'Lingerie, praia e fitness', 'R. Ver. José Martins da Costa, 202, lojas 1 e 2', 'Seg 14h às 17h45, ter a sáb 9h às 17h45', 'ChIJtQB3akWKlwAR9SHFlebgbPA'),
  loja('mimar', 'Mimar Lingerie', 'Lingerie', 'Lingerie, pijamas, praia e fitness', 'R. Ver. José Martins da Costa, 259, loja 9', 'Seg a sáb 9h às 18h, dom 9h às 16h', 'ChIJK91GAI2KlwARUyTdf-0B6ZA'),
  loja('cm', 'C&M Fitness', 'Fitness', 'Moda fitness', 'Av. Manoel Carneiro de Menezes, 227', 'Seg a sáb 9h às 17h', 'ChIJScO1ZkWKlwARRldFxNHykWQ'),
  loja('suspiro', 'Suspiro Íntimo', 'Lingerie', 'Lingerie', 'Av. Manoel Carneiro de Menezes, 332', 'Seg a sáb 9h30 às 18h', 'ChIJadQmA6OLlwARAvfg6EvxAoE'),
  loja('ronan', 'Atacadão do Ronan', 'Serviços', 'Atacado e variedades', 'Av. Manoel Carneiro de Menezes, 92', 'Seg a sáb 8h às 18h, dom 9h às 17h', 'ChIJuSX7Jm-KlwARrSIS8P5JufU'),
  loja('serra', 'Serra Bella Self Service', 'Comer', 'Restaurante self-service', 'Rod. Pres. João Goulart, 806', 'Seg a sex 11h às 15h30, sáb e dom até 16h', 'ChIJaeS2kEWKlwAROCDCPLHqbWM'),
  loja('celeiro', 'Celeiro Rações', 'Pet', 'Rações e produtos para animais', 'Av. Manoel Carneiro de Menezes, 186', 'Seg a sex 8h às 18h, sáb até 17h', 'ChIJ34s37UWKlwARaUWce6VHeSo'),
  loja('beijos', 'Beijos e Lambeijos', 'Pet', 'Banho e tosa', 'Av. Manoel Carneiro de Menezes, 520', 'Seg a sáb 9h às 17h', 'ChIJeXjBYVSLlwARxDuXZS45ETE'),
  loja('novafri', 'Nova Fri Lingerie', 'Lingerie', 'Lingerie', 'Av. Ana Barbosa Moreira, 652', 'Ter a sáb 8h às 17h', 'ChIJO1S4nhyLlwARaWIUDC8TPJE'),
  loja('madfire', 'Mad Fire Hambúrguer', 'Comer', 'Hamburgueria, à noite', 'Av. Ana Barbosa Moreira, 662', 'Qua a seg, a partir das 18h', 'ChIJjSMZsz-LlwARZzrSJ8sR9ls'),
  loja('ccm', 'CCM Fashion Fitness', 'Fitness', 'Moda fitness', 'R. José Pedro Ferreira, 216', 'Seg 10h às 18h, ter a sáb 9h às 18h', 'ChIJ3XLYXEWKlwARdwko-q3-zss'),
  loja('brites', 'The Brites House', 'Comer', 'Café, salgados e pastéis', 'Rodoviária Sul, R. Ver. José Martins da Costa, 163', 'Seg a sex 6h às 18h, sáb 8h às 17h', 'ChIJry4-faSLlwARqLKBpO-Pf-U'),
  loja('graca', 'Restaurante da Graça', 'Comer', 'Comida caseira', 'R. Luiz de Camões, 46', 'Seg a sáb 8h às 18h', 'ChIJOZINKKyLlwARaJibnMFBN4M'),
  loja('art', 'Art Íntima Lingerie', 'Lingerie', 'Lingerie', 'Av. Manoel Carneiro de Menezes, 1598', 'Seg a sex 9h às 17h, sáb até 16h', 'ChIJrXjOz2-LlwAR-DfGD4y3qgc'),
];

export const parada: Local = {
  id: 'bus',
  nome: 'Av. Ana Barbosa Moreira',
  endereco: 'Parada de ônibus de excursão, altura do nº 27',
  horario: 'Siga a sinalização da rua',
  busca: '-22.30735,-42.52223',
};

export const buscarLocal = (id: string | null): Local | undefined => [parada, ...lojas].find((l) => l.id === id);

export const linkGoogleMaps = ({ busca, placeId }: Local) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busca)}` +
  (placeId ? `&query_place_id=${placeId}` : '');

const semAcento = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const combina = (l: Loja, filtro: Filtro) =>
  filtro === 'Todas' || l.categoria === filtro || semAcento(l.vende).includes(semAcento(filtro));

export const contarLojas = (filtro: Filtro) => lojas.filter((l) => combina(l, filtro)).length;

export const filtrarLojas = (filtro: Filtro, texto: string) => {
  const termo = semAcento(texto.trim());
  return lojas
    .filter((l) => combina(l, filtro) && semAcento(`${l.nome} ${l.vende} ${l.endereco}`).includes(termo))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
};
