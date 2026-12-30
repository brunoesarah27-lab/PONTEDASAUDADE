import { useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { Alternador } from '../componentes/Alternador';
import { TracadoMapa } from '../componentes/TracadoMapa';
import { area, avisos, centroInicial, nomesDeRua, pinos, posicoes, type Ponto, type Vista } from '../dados/mapa';

const ESCALA_DE_PERTO = 1.1;
const LARGURA_DO_DESENHO = 390;

const vistas = [
  { valor: 'chegar', nome: 'Entrar e parar' },
  { valor: 'lojas', nome: 'Lojas de perto' },
] as const;

interface Props {
  vista: Vista;
  onVista: (vista: Vista) => void;
  selecionado: string | null;
  onSelecionar: (id: string | null) => void;
}

export function Mapa({ vista, onVista, selecionado, onSelecionar }: Props) {
  const caixa = useRef<HTMLDivElement>(null);
  const alvo = useRef<Ponto>(centroInicial);
  const arraste = useRef<{ x: number; y: number; esquerda: number; topo: number } | null>(null);
  const arrastou = useRef(false);
  const [largura, setLargura] = useState(LARGURA_DO_DESENHO);

  const perto = vista === 'lojas';
  // "Entrar e parar" mostra o mapa inteiro; "Lojas de perto" amplia e rola.
  const escala = perto ? ESCALA_DE_PERTO : largura / area.largura;
  const px = ([x, y]: Ponto) => ({ left: Math.round(x * escala), top: Math.round((y - area.topo) * escala) });

  useLayoutEffect(() => {
    const el = caixa.current;
    if (!el) return;
    const medir = () => setLargura(el.clientWidth);
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  const centralizar = ([x, y]: Ponto) => {
    const el = caixa.current;
    if (!el) return;
    el.scrollLeft = x * ESCALA_DE_PERTO - el.clientWidth / 2;
    el.scrollTop = (y - area.topo) * ESCALA_DE_PERTO - 190;
  };

  useLayoutEffect(() => {
    if (perto) centralizar(alvo.current);
  }, [perto]);

  const trocarVista = (nova: Vista) => {
    alvo.current = centroInicial;
    if (perto && nova === 'lojas') centralizar(centroInicial);
    onVista(nova);
    onSelecionar(null);
  };

  const irParaLoja = (id: string) => {
    alvo.current = posicoes[id];
    if (perto) centralizar(posicoes[id]);
    onVista('lojas');
    onSelecionar(id);
  };

  // No toque a rolagem é nativa; com o mouse, arrastar move o mapa.
  const iniciarArraste = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    arraste.current = { x: e.clientX, y: e.clientY, esquerda: el.scrollLeft, topo: el.scrollTop };
    arrastou.current = false;
  };
  const arrastar = (e: MouseEvent<HTMLDivElement>) => {
    const inicio = arraste.current;
    if (!inicio) return;
    if (!e.buttons) {
      arraste.current = null;
      return;
    }
    const dx = e.clientX - inicio.x;
    const dy = e.clientY - inicio.y;
    if (Math.hypot(dx, dy) > 4) arrastou.current = true;
    e.currentTarget.scrollLeft = inicio.esquerda - dx;
    e.currentTarget.scrollTop = inicio.topo - dy;
  };
  // Soltar o mouse sobre um pino depois de arrastar não deve abrir a loja.
  const ignorarCliqueDoArraste = (e: MouseEvent) => {
    if (arrastou.current && e.detail > 0) e.stopPropagation();
    arrastou.current = false;
  };

  return (
    <>
      <div className="mapa-topo">
        <h1 className="titulo-tela">Mapa</h1>
        <Alternador rotulo="O que mostrar no mapa" opcoes={vistas} valor={vista} onEscolher={trocarVista} />
      </div>

      <div
        className={perto ? 'mapa-caixa mapa-caixa--perto' : 'mapa-caixa'}
        ref={caixa}
        onMouseDown={iniciarArraste}
        onMouseMove={arrastar}
        onClickCapture={ignorarCliqueDoArraste}
      >
        <div
          className="mapa-desenho"
          style={{ width: Math.round(area.largura * escala), height: Math.round(area.altura * escala) }}
        >
          <TracadoMapa />
          {nomesDeRua[vista].map((r) => (
            <span
              key={`${r.texto}${r.ponto}`}
              className="mapa-rua"
              style={{ ...px(r.ponto), color: r.cor, transform: `translate(-50%, -50%) rotate(${r.angulo}deg)` }}
            >
              {r.texto}
            </span>
          ))}
          {pinos.map((p) => (
            <button
              key={p.id}
              className={perto ? 'pino pino--perto' : 'pino'}
              aria-label={p.nome}
              aria-pressed={p.id === selecionado}
              style={{ ...px(p.ponto), backgroundColor: p.id === selecionado ? undefined : p.cor }}
              onClick={() => irParaLoja(p.id)}
            >
              {perto && p.numero}
            </button>
          ))}
          {avisos[vista].map((a) => (
            <button
              key={a.texto}
              className="mapa-aviso"
              style={{ ...px(a.ponto), transform: `translate(${a.deslocamento}, -50%)` }}
              onClick={() => onSelecionar('bus')}
            >
              {a.texto}
            </button>
          ))}
        </div>
      </div>

      {perto ? (
        <div className="mapa-legenda">
          <p className="apoio">Arraste o mapa. Toque em um número ou em um nome.</p>
          {pinos.map((p) => (
            <button key={p.id} onClick={() => irParaLoja(p.id)}>
              <span style={{ backgroundColor: p.cor }}>{p.numero}</span>
              {p.nome}
            </button>
          ))}
          <p className="apoio">
            A Art Íntima fica mais ao sul, fora deste mapa. Traçado: © colaboradores do OpenStreetMap.
          </p>
        </div>
      ) : (
        <div className="mapa-instrucoes">
          <div>
            <strong>Entrar</strong>
            <br />
            Da RJ-116, a rua principal, vire na Av. Ana Barbosa Moreira, perto da ponte.
          </div>
          <div>
            <strong>Parar</strong>
            <br />
            Na própria Av. Ana Barbosa Moreira, na altura do nº 27. Dali são uns 260 m a pé até a primeira loja.
          </div>
          <div>
            <strong>Sair</strong>
            <br />
            Siga em frente. O trecho final é mão única e sai na R. Álvares de Azevedo.
          </div>
          <p className="apoio">
            Siga sempre a sinalização da rua. Traçado: © colaboradores do OpenStreetMap.
          </p>
        </div>
      )}
    </>
  );
}
