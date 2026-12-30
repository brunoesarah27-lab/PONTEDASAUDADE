import { IlustracaoPonte } from '../componentes/IlustracaoPonte';
import { cadastroAberto } from '../configuracao';
import { contarLojas, type Categoria } from '../dados/lojas';
import { linkDaTela } from '../navegacao';

const atalhos: { nome: string; categoria: Categoria }[] = [
  { nome: 'Lingerie', categoria: 'Lingerie' },
  { nome: 'Moda fitness', categoria: 'Fitness' },
  { nome: 'Pijamas', categoria: 'Pijamas' },
  { nome: 'Onde comer', categoria: 'Comer' },
];

interface Props {
  temConta: boolean;
  onVerMapa: () => void;
  onVerCategoria: (categoria: Categoria) => void;
}

export function Inicio({ temConta, onVerMapa, onVerCategoria }: Props) {
  return (
    <>
      <header className="inicio-capa">
        <IlustracaoPonte />
        <div className="inicio-topo">
          <h1>
            Passa na
            <br />
            Ponte
          </h1>
          {cadastroAberto && (
            <a className="inicio-conta" href={linkDaTela('cadastro')}>
              {temConta ? 'Conta' : 'Entrar'}
            </a>
          )}
        </div>
        <p>As lojas da Ponte da Saudade, em Nova Friburgo</p>
      </header>

      <div className="inicio-corpo">
        <a className="cartao-onibus" href={linkDaTela('mapa')} onClick={onVerMapa}>
          <svg
            aria-hidden="true"
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="13" rx="2.5" />
            <path d="M3 11 H21 M12 4 V11 M6 17 V20 M18 17 V20" />
          </svg>
          <span>
            <strong>Onde o ônibus para</strong>
            <span>Av. Ana Barbosa Moreira, a uns 260 m das lojas</span>
          </span>
        </a>

        <section className="inicio-procura">
          <h2 className="titulo-secao">O que você procura?</h2>
          <div className="atalhos">
            {atalhos.map((a) => (
              <button key={a.categoria} onClick={() => onVerCategoria(a.categoria)}>
                <strong>{a.nome}</strong>
                <span className="apoio">{contarLojas(a.categoria)} lugares</span>
              </button>
            ))}
          </div>
        </section>

        <a className="cartao-promocao" href={linkDaTela('ofertas')}>
          <span className="titulo-secao">Mês da Promoção</span>
          <span>
            As lojas combinam um mês inteiro de ofertas.
            {cadastroAberto && ' Cadastre-se e receba o aviso.'}
          </span>
        </a>
      </div>
    </>
  );
}
