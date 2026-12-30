import { cadastroAberto, mostrarCupom } from '../configuracao';
import { linkDaTela } from '../navegacao';

const meses = [
  ['Maio', 'Dia das Mães', 'Lingerie, pijamas e presentes'],
  ['Junho', 'Dia dos Namorados', 'Lojas de moda íntima'],
  ['Julho', 'Inverno na serra', 'Pijamas, férias e excursões'],
  ['Novembro', 'Ofertas antes do Natal', 'Todas as lojas da rua'],
];

export function Ofertas({ temConta }: { temConta: boolean }) {
  return (
    <>
      <header className="ofertas-topo">
        <h1>Mês da Promoção</h1>
        <p>
          As lojas da Ponte da Saudade escolhem juntas o mês e as ofertas.
          {cadastroAberto && ' Quem tem cadastro recebe antes.'}
        </p>
        {cadastroAberto && (temConta ? (
          <p className="ofertas-ativo">
            Cadastro ativo. O aviso chega assim que as lojas fecharem o próximo mês.
          </p>
        ) : (
          <a className="ofertas-cadastro" href={linkDaTela('cadastro')}>
            Quero receber as promoções
          </a>
        ))}
      </header>
      <div className="ofertas-corpo">
        <section>
          <h2 className="titulo-secao">Calendário do ano</h2>
          <p className="apoio">Ideias para as lojas votarem. Nada foi combinado ainda.</p>
          {meses.map(([mes, titulo, detalhe]) => (
            <div className="mes" key={mes}>
              <span className="destaque">{mes}</span>
              <span>
                <strong>{titulo}</strong>
                <span className="apoio">{detalhe}</span>
              </span>
            </div>
          ))}
        </section>
        {mostrarCupom && (
          <div className="cupom">
            <strong>Modelo de cupom</strong>
            <span className="cupom-desconto">[desconto da loja]</span>
            <span className="apoio">[nome da loja], válido de [início] a [fim]. Mostre no caixa.</span>
          </div>
        )}
      </div>
    </>
  );
}
