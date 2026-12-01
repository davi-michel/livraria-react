// src/pages/Falha.jsx
import { Link } from 'react-router-dom';

export function Falha() {
  return (
    <section className="card" style={{ maxWidth: '480px', margin: '2rem auto', textAlign: 'center' }}>
      <h1 style={{ color: '#dc2626' }}>tentativa de golpe</h1>
      <p>Não foi possível concluir o pagamento com o cartão informado.</p>
      <Link to="/pagamento" className="btn">Tentar novamente</Link>
    </section>
  );
}
