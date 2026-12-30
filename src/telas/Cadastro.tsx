import { useState } from 'react';
import { Alternador } from '../componentes/Alternador';
import { linkDaTela } from '../navegacao';

const modos = [
  { valor: 'celular', nome: 'Celular' },
  { valor: 'cpf', nome: 'CPF' },
] as const;

const exemplos = { celular: '(22) 90000-0000', cpf: '000.000.000-00' };

interface Props {
  temConta: boolean;
  onEntrar: () => void;
  onSair: () => void;
}

export function Cadastro({ temConta, onEntrar, onSair }: Props) {
  const [modo, setModo] = useState<'celular' | 'cpf'>('celular');

  if (temConta) {
    return (
      <div className="cadastro">
        <h1 className="titulo-tela">Tudo certo!</h1>
        <p>Você vai receber o aviso do próximo Mês da Promoção.</p>
        <a className="botao-principal" href={linkDaTela('ofertas')}>
          Ver promoções
        </a>
        <button className="botao-contorno" onClick={onSair}>
          Sair
        </button>
      </div>
    );
  }

  // Rascunho: ainda não existe servidor. O formulário não envia nem guarda nada.
  return (
    <form
      className="cadastro"
      autoComplete="off"
      onSubmit={(e) => {
        e.preventDefault();
        onEntrar();
      }}
    >
      <h1 className="titulo-tela">Crie sua conta</h1>
      <p className="cadastro-intro">
        Para receber o aviso de cada Mês da Promoção. O mapa e as lojas ficam abertos para todos.
      </p>
      <Alternador rotulo="Como quer entrar" opcoes={modos} valor={modo} onEscolher={setModo} />
      <label className="campo">
        Nome
        <input type="text" />
      </label>
      <label className="campo">
        {modo === 'celular' ? 'Celular' : 'CPF'}
        <input type="text" inputMode="numeric" placeholder={exemplos[modo]} />
      </label>
      <label className="campo">
        Senha
        <input type="password" autoComplete="off" />
      </label>
      <label className="aceite">
        <input type="checkbox" />
        Aceito receber promoções das lojas da Ponte da Saudade. Posso cancelar quando quiser.
      </label>
      <button className="botao-principal" type="submit">
        Criar conta
      </button>
      <p className="apoio">Rascunho: nada do que for digitado aqui é enviado ou guardado.</p>
    </form>
  );
}
