import { linkGoogleMaps, type Local } from '../dados/lojas';

export function FichaDoLocal({ local, onFechar }: { local: Local; onFechar: () => void }) {
  return (
    <section className="ficha" aria-label={local.nome} aria-live="polite">
      <div className="ficha-topo">
        <h2 className="titulo-secao">{local.nome}</h2>
        <button className="ficha-fechar" onClick={onFechar} aria-label="Fechar">
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M4 4 L16 16 M16 4 L4 16" />
          </svg>
        </button>
      </div>
      <span>{local.endereco}</span>
      <span>{local.horario}</span>
      <a className="ficha-link" href={linkGoogleMaps(local)} target="_blank" rel="noreferrer">
        Como chegar pelo Google Maps
      </a>
    </section>
  );
}
