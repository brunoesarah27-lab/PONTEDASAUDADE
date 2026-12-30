const passos = [
  ['9h', 'Chegada do ônibus', 'Desembarque na Av. Ana Barbosa Moreira, altura do nº 27.'],
  ['9h10', 'Café e pijamas', 'The Brites House e Fernanda Foligno, na Rodoviária Sul.'],
  ['9h45', 'Lingerie, praia e fitness', 'Maria Bonitta, CBS, De Chelles, Mimar e Suspiro Íntimo, em sequência.'],
  ['11h30', 'Atacadão do Ronan', 'Variedades e preço de atacado.'],
  ['12h15', 'Almoço', 'Serra Bella Self Service, na mesma rua.'],
  ['13h30', 'Mimo para o pet', 'Celeiro Rações e Beijos e Lambeijos.'],
  ['14h30', 'Volta ao ônibus', 'Retorno ao mesmo ponto da chegada.'],
];

interface Props {
  feitas: ReadonlySet<number>;
  onAlternar: (indice: number) => void;
}

export function Roteiro({ feitas, onAlternar }: Props) {
  return (
    <>
      <header className="roteiro-topo">
        <h1 className="titulo-tela">Um dia de compras</h1>
        <p>Sugestão para excursão, de terça a sábado. Marque cada parada ao passar.</p>
        <div className="progresso" aria-hidden="true">
          <div style={{ width: `${Math.round((feitas.size / passos.length) * 100)}%` }} />
        </div>
        <p className="roteiro-feitas" role="status">
          {feitas.size} de {passos.length} paradas feitas
        </p>
      </header>
      <div className="roteiro-passos">
        {passos.map(([hora, titulo, detalhe], i) => (
          <button key={hora} aria-pressed={feitas.has(i)} onClick={() => onAlternar(i)}>
            <span className="destaque">{hora}</span>
            <span className="passo-texto">
              <strong>{titulo}</strong>
              <span className="apoio">{detalhe}</span>
            </span>
            <span className="passo-marca" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 8.5 L6.5 12 L13 4.5" />
              </svg>
            </span>
          </button>
        ))}
        <p className="apoio">Segunda, a De Chelles abre só às 14h. Domingo, várias lojas fecham.</p>
      </div>
    </>
  );
}
