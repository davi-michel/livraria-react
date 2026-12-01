import { Link } from 'react-router-dom';
import { useCarrinho } from '../hooks/useCarrinho';
import { formatarMoeda } from '../utils/moeda';

export function Carrinho() {
  const { itens, alterarQuantidade, removerItem, valorTotal } = useCarrinho();

  if (itens.length === 0) {
    return (
      <section>
        <h1>Seu carrinho está vazio</h1>
        <p style={{ margin: '0.75rem 0' }}>Explore nosso catálogo e adicione livros para continuar.</p>
        <Link to="/livros" className="btn" style={{ display: 'inline-block' }}>
          Ir para o catálogo de livros
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Carrinho de Compras</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        {itens.map((item) => (
          <div
            key={item.id}
            className="card"
            style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}
          >
            <div style={{ flex: 1 }}>
              <h2>{item.titulo}</h2>
              <p>Unitário: {formatarMoeda(item.preco)}</p>
              <p>Subtotal: <strong>{formatarMoeda(item.preco * item.quantidade)}</strong></p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn btn-secundario"
                disabled={item.quantidade <= 1}
                onClick={() => alterarQuantidade(item.id, item.quantidade - 1)}
              >
                -
              </button>
              <span>{item.quantidade}</span>
              <button
                type="button"
                className="btn btn-secundario"
                disabled={item.quantidade >= item.estoque}
                onClick={() => alterarQuantidade(item.id, item.quantidade + 1)}
              >
                +
              </button>
              <button
                type="button"
                className="btn btn-perigo"
                onClick={() => removerItem(item.id)}
              >
                Remover
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h2>Total da Compra: {formatarMoeda(valorTotal)}</h2>
        <Link to="/pagamento" className="btn" style={{ marginTop: '0.75rem' }}>
          Finalizar compra
        </Link>
      </div>
    </section>
  );
}
