import { createContext, useState, useMemo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { calcularTotalCarrinho, calcularQuantidadeTotal } from '../utils/carrinho';

export const CarrinhoContext = createContext(null);

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([]);

  const adicionarItem = useCallback((livro) => {
    if (!livro || livro.estoque <= 0) return;

    setItens((prev) => {
      const existente = prev.find((item) => item.id === livro.id);
      if (existente) {
        if (existente.quantidade >= livro.estoque) return prev;
        return prev.map((item) =>
          item.id === livro.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...prev, { ...livro, quantidade: 1 }];
    });
  }, []);

  const alterarQuantidade = useCallback((id, novaQuantidade) => {
    setItens((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const qtdValida = Math.max(1, Math.min(novaQuantidade, item.estoque));
        return { ...item, quantidade: qtdValida };
      })
    );
  }, []);

  const removerItem = useCallback((id) => {
    setItens((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const limparCarrinho = useCallback(() => {
    setItens([]);
  }, []);

  const quantidadeTotal = useMemo(() => calcularQuantidadeTotal(itens), [itens]);
  const valorTotal = useMemo(() => calcularTotalCarrinho(itens), [itens]);

  const value = useMemo(
    () => ({
      itens,
      adicionarItem,
      alterarQuantidade,
      removerItem,
      limparCarrinho,
      quantidadeTotal,
      valorTotal,
    }),
    [itens, adicionarItem, alterarQuantidade, removerItem, limparCarrinho, quantidadeTotal, valorTotal]
  );

  return (
    <CarrinhoContext.Provider value={value}>
      {children}
    </CarrinhoContext.Provider>
  );
}

CarrinhoProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
