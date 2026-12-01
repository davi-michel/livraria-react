export function filtrarLivros(livros, termo) {
  if (!Array.isArray(livros)) return [];
  const termoLimpo = (termo || '').trim().toLowerCase();
  if (!termoLimpo) return livros;

  return livros.filter(
    (livro) =>
      livro.titulo.toLowerCase().includes(termoLimpo) ||
      livro.autor.toLowerCase().includes(termoLimpo)
  );
}
