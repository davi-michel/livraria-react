// src/components/organisms/Header.jsx
import { Link } from 'react-router-dom';
import { useCarrinho } from '../../hooks/useCarrinho';

export function Header() {
  const { quantidadeTotal } = useCarrinho();

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/livros" style={{ fontSize: '1.3rem', fontWeight: '800' }}>
          Livraria React
        </Link>
        <nav className="nav-links" aria-label="Navegação principal">
          <Link to="/livros">Livros</Link>
          <Link to="/carrinho">
            Carrinho
            <span className="badge" aria-label={`${quantidadeTotal} itens no carrinho`}>
              {quantidadeTotal}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
