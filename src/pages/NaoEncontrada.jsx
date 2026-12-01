// src/pages/NaoEncontrada.jsx
import { Link } from 'react-router-dom';

export function NaoEncontrada() {
  return (
    <section style={{ textAlign: 'center', marginTop: '3rem' }}>
      <h1>404 - Página não encontrada</h1>
      <Link to="/livros" className="btn" style={{ display: 'inline-block', marginTop: '1rem' }}>
        Voltar para /livros
      </Link>
    </section>
  );
}
