const BASE_URL = 'http://localhost:3001';

export async function buscarLivros() {
  const response = await fetch(`${BASE_URL}/livros`);
  if (!response.ok) {
    throw new Error('Não foi possível carregar o catálogo de livros.');
  }
  return response.json();
}

export async function buscarLivroPorId(id) {
  const response = await fetch(`${BASE_URL}/livros/${id}`);
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error('Erro ao buscar os detalhes do livro.');
  }
  return response.json();
}
