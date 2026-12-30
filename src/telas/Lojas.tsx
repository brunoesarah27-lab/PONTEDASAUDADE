import { corDaCategoria, filtrarLojas, filtros, type Filtro } from '../dados/lojas';

interface Props {
  busca: string;
  onBusca: (texto: string) => void;
  filtro: Filtro;
  onFiltro: (filtro: Filtro) => void;
  onSelecionar: (id: string) => void;
}

export function Lojas({ busca, onBusca, filtro, onFiltro, onSelecionar }: Props) {
  const lista = filtrarLojas(filtro, busca);

  return (
    <div className="lojas">
      <h1 className="titulo-tela">Lojas</h1>
      <label className="campo campo--busca">
        Buscar por nome ou produto
        <input type="search" value={busca} onChange={(e) => onBusca(e.target.value)} />
      </label>
      <div className="filtros" role="group" aria-label="Categorias">
        {filtros.map((f) => (
          <button key={f} aria-pressed={f === filtro} onClick={() => onFiltro(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="lojas-lista">
        {lista.map((l) => (
          <button key={l.id} onClick={() => onSelecionar(l.id)}>
            <span className="loja-inicial" aria-hidden="true" style={{ backgroundColor: corDaCategoria[l.categoria] }}>
              {l.nome[0]}
            </span>
            <span className="loja-texto">
              <strong>{l.nome}</strong>
              <span className="apoio">{l.vende}</span>
            </span>
          </button>
        ))}
        {lista.length === 0 && (
          <p className="lojas-vazio">Nenhuma loja com esse nome. Tente outra palavra ou toque em Todas.</p>
        )}
        <p className="apoio">
          Endereços e horários: Google Maps, dezembro de 2026. Falta confirmar com cada loja.
        </p>
      </div>
    </div>
  );
}
