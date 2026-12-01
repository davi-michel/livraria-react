import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { formatarMoeda } from '../../utils/moeda';

export function LivroCard({ livro, onAdicionar }) {
  const esgotado = livro.estoque <= 0;

  return (
    <article className="card">
      <div>
        <img src={livro.capa} alt={`Capa do livro ${livro.titulo}`} />
        <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: '#475569' }}>{livro.categoria}</span>
          {esgotado && <span className="selo-esgotado">Esgotado</span>}
        </div>
        <h2 style={{ fontSize: '1.1rem', marginTop: '0.35rem' }}>{livro.titulo}</h2>
        <p style={{ fontSize: '0.9rem', color: '#475569' }}>{livro.autor}</p>
        <p style={{ fontWeight: '700', fontSize: '1.15rem', marginTop: '0.5rem' }}>
          {formatarMoeda(livro.preco)}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <Link to={`/livros/${livro.id}`} className="btn btn-secundario">
          Ver detalhes
        </Link>
        <button
          type="button"
          className="btn"
          disabled={esgotado}
          onClick={() => onAdicionar(livro)}
        >
          Adicionar ao carrinho
        </button>
      </div>
    </article>
  );
}

LivroCard.propTypes = {
  livro: PropTypes.shape({
    id: PropTypes.string.isRequired,
    titulo: PropTypes.string.isRequired,
    autor: PropTypes.string.isRequired,
    preco: PropTypes.number.isRequired,
    categoria: PropTypes.string.isRequired,
    capa: PropTypes.string.isRequired,
    estoque: PropTypes.number.isRequired,
  }).isRequired,
  onAdicionar: PropTypes.func.isRequired,
};
