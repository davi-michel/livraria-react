export function calcularTotalCarrinho(itens) {
  if (!Array.isArray(itens)) return 0;
  return itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
}

export function calcularQuantidadeTotal(itens) {
  if (!Array.isArray(itens)) return 0;
  return itens.reduce((acc, item) => acc + item.quantidade, 0);
}
