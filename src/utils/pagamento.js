export function todosDigitosIguais(numeroCartao) {
  const apenasDigitos = String(numeroCartao || '').replace(/\D/g, '');
  if (apenasDigitos.length !== 16) return false;
  return /^(\d)\1{15}$/.test(apenasDigitos);
}
