import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { buscarLivroPorId } from '../services/api';
import { useCarrinho } from '../hooks/useCarrinho';
import { formatarMoeda } from '../utils/moeda';

export function DetalheLivro() {
  const { id } = useParams();
  const [livro, setLivro] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [naoEncontrado, setNaoEncontrado] = useState(false);
  const { adicionarItem } = useCarrinho();

  useEffect(() => {
    async function carregar() {
      try {
        setCarregando(true);
        const dados = await buscarLivroPorId(id);
        if (!dados) {
          setNaoEncontrado(true);
        } else {
          setLivro(dados);
        }
      } catch {
        setNaoEncontrado(true);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, [id]);

  if (carregando) return <p>Carregando detalhes do livro...</p>;

  if (naoEncontrado || !livro) {
    return (
      <div>
        <h1>Livro não encontrado</h1>
        <Link to="/livros" className="btn" style={{ display: 'inline-block', marginTop: '1rem' }}>
          Voltar para o catálogo
        </Link>
      </div>
    );
  }

  const esgotado = livro.estoque <= 0;

  return (
    <article className="card" style={{ maxWidth: '720px', margin: '1rem auto' }}>
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        <img
          src={livro.capa}
          alt={`Capa detalhada do livro ${livro.titulo}`}
          style={{ width: '240px', height: '340px' }}
        />
        <div style={{ flex: 1 }}>
          <h1>{livro.titulo}</h1>
          <p style={{ color: '#475569', marginTop: '0.25rem' }}>
            Autor: <strong>{livro.autor}</strong> | Categoria: {livro.categoria}
          </p>
          <p style={{ fontSize: '1.4rem', fontWeight: '700', margin: '1rem 0' }}>
            {formatarMoeda(livro.preco)}
          </p>
          <p>{livro.resumo}</p>
          <p style={{ marginTop: '1rem' }}>
            Estoque disponível: <strong>{livro.estoque}</strong>
          </p>

          <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <button
              type="button"
              className="btn"
              disabled={esgotado}
              onClick={() => adicionarItem(livro)}
            >
              Adicionar ao carrinho
            </button>
            {esgotado && <span className="selo-esgotado">Esgotado</span>}
            <Link to="/livros" className="btn btn-secundario">
              Voltar
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
