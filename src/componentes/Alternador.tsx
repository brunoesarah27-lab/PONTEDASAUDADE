interface Props<T extends string> {
  rotulo: string;
  opcoes: readonly { valor: T; nome: string }[];
  valor: T;
  onEscolher: (valor: T) => void;
}

/** Duas opções lado a lado; a escolhida fica preta. */
export function Alternador<T extends string>({ rotulo, opcoes, valor, onEscolher }: Props<T>) {
  return (
    <div className="alternador" role="group" aria-label={rotulo}>
      {opcoes.map((o) => (
        <button key={o.valor} type="button" aria-pressed={o.valor === valor} onClick={() => onEscolher(o.valor)}>
          {o.nome}
        </button>
      ))}
    </div>
  );
}
