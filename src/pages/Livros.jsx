import { useState, useEffect, useMemo } from 'react';
import { buscarLivros } from '../services/api';
import { filtrarLivros } from '../utils/busca';
import { useCarrinho } from '../hooks/useCarrinho';
import { LivroCard } from '../components/molecules/LivroCard';

export function Livros() {
  const [livros, setLivros] = useState([]);
  const [busca, setBusca] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const { adicionarItem } = useCarrinho();

  useEffect(() => {
    async function carregar() {
      try {
        setCarregando(true);
        setErro('');
        const dados = await buscarLivros();
        setLivros(dados);
      } catch (err) {
        setErro(err.message || 'Erro ao conectar com o servidor.');
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  const livrosFiltrados = useMemo(
    () => filtrarLivros(livros, busca),
    [livros, busca]
  );

  if (carregando) return <p role="status">Carregando catálogo de livros...</p>;
  if (erro) return <p role="alert" className="erro-texto">{erro}</p>;
  if (livros.length === 0) return <p>Nenhum livro cadastrado no catálogo.</p>;

  return (
    <section>
      <h1>Catálogo de Livros</h1>

      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', maxWidth: '500px' }}>
        <label htmlFor="campo-busca" style={{ position: 'absolute', left: '-9999px' }}>
          Buscar por título ou autor
        </label>
        <input
          id="campo-busca"
          type="text"
          className="input-campo"
          placeholder="Buscar por título ou autor..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        {busca && (
          <button type="button" className="btn btn-secundario" onClick={() => setBusca('')}>
            Limpar
          </button>
        )}
      </div>

      {livrosFiltrados.length === 0 ? (
        <div style={{ marginTop: '2rem' }}>
          <p>Nenhum livro encontrado</p>
          <button
            type="button"
            className="btn btn-secundario"
            style={{ marginTop: '0.75rem' }}
            onClick={() => setBusca('')}
          >
            Limpar busca
          </button>
        </div>
      ) : (
        <div className="grade-livros">
          {livrosFiltrados.map((livro) => (
            <LivroCard key={livro.id} livro={livro} onAdicionar={adicionarItem} />
          ))}
        </div>
      )}
    </section>
  );
}
