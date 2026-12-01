// src/pages/Sucesso.jsx
import { Link } from 'react-router-dom';

export function Sucesso() {
  return (
    <section className="card" style={{ maxWidth: '480px', margin: '2rem auto', textAlign: 'center' }}>
      <h1 style={{ color: '#16a34a' }}>Compra realizada com sucesso!</h1>
      <p>Seu pedido foi aprovado e em breve será enviado.</p>
      <Link to="/livros" className="btn">Voltar para a loja</Link>
    </section>
  );
}
