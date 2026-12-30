import { useLayoutEffect, useRef, useState } from 'react';
import { BarraDeAbas } from './componentes/BarraDeAbas';
import { FichaDoLocal } from './componentes/FichaDoLocal';
import { buscarLocal, type Filtro } from './dados/lojas';
import type { Vista } from './dados/mapa';
import { irPara, useTela } from './navegacao';
import { Cadastro } from './telas/Cadastro';
import { Inicio } from './telas/Inicio';
import { Lojas } from './telas/Lojas';
import { Mapa } from './telas/Mapa';
import { Ofertas } from './telas/Ofertas';
import { Roteiro } from './telas/Roteiro';

export function App() {
  const tela = useTela();
  const [telaAnterior, setTelaAnterior] = useState(tela);
  const [selecionado, setSelecionado] = useState<string | null>(null);
  const [vista, setVista] = useState<Vista>('chegar');
  const [filtro, setFiltro] = useState<Filtro>('Todas');
  const [busca, setBusca] = useState('');
  const [feitas, setFeitas] = useState<ReadonlySet<number>>(() => new Set([0]));
  const [temConta, setTemConta] = useState(false);
  const conteudo = useRef<HTMLElement>(null);

  // Trocar de tela (também pelo botão voltar) fecha a ficha aberta.
  if (tela !== telaAnterior) {
    setTelaAnterior(tela);
    setSelecionado(null);
  }

  useLayoutEffect(() => {
    conteudo.current?.scrollTo(0, 0);
  }, [tela]);

  const local = tela === 'mapa' || tela === 'lojas' ? buscarLocal(selecionado) : undefined;

  const alternarParada = (i: number) => {
    const novas = new Set(feitas);
    if (!novas.delete(i)) novas.add(i);
    setFeitas(novas);
  };

  return (
    <div className="app">
      <main className="conteudo" ref={conteudo}>
        {tela === 'inicio' && (
          <Inicio
            temConta={temConta}
            onVerMapa={() => setVista('chegar')}
            onVerCategoria={(categoria) => {
              setFiltro(categoria);
              setBusca('');
              irPara('lojas');
            }}
          />
        )}
        {tela === 'mapa' && (
          <Mapa vista={vista} onVista={setVista} selecionado={selecionado} onSelecionar={setSelecionado} />
        )}
        {tela === 'lojas' && (
          <Lojas
            busca={busca}
            onBusca={setBusca}
            filtro={filtro}
            onFiltro={(novo) => {
              setFiltro(novo);
              setSelecionado(null);
            }}
            onSelecionar={setSelecionado}
          />
        )}
        {tela === 'roteiro' && <Roteiro feitas={feitas} onAlternar={alternarParada} />}
        {tela === 'ofertas' && <Ofertas temConta={temConta} />}
        {tela === 'cadastro' && (
          <Cadastro temConta={temConta} onEntrar={() => setTemConta(true)} onSair={() => setTemConta(false)} />
        )}
      </main>
      {local && <FichaDoLocal local={local} onFechar={() => setSelecionado(null)} />}
      <BarraDeAbas tela={tela} />
    </div>
  );
}
