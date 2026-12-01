import { describe, it, expect } from 'vitest';
import { filtrarLivros } from '../busca';
import { calcularTotalCarrinho, calcularQuantidadeTotal } from '../carrinho';
import { todosDigitosIguais } from '../pagamento';
import { formatarMoeda } from '../moeda';

const mockLivros = [
  { id: '1', titulo: 'O Hobbit', autor: 'J.R.R. Tolkien', preco: 50 },
  { id: '2', titulo: 'Código Limpo', autor: 'Robert C. Martin', preco: 100 },
];

describe('Regras de Negócio - Busca (filtrarLivros)', () => {
  it('deve filtrar por título ou autor ignorando maiúsculas/minúsculas (caminho feliz)', () => {
    const resultado = filtrarLivros(mockLivros, 'tolkien');
    expect(resultado).toHaveLength(1);
    expect(resultado[0].titulo).toBe('O Hobbit');
  });

  it('deve retornar lista vazia quando nenhum livro corresponder (caminho triste)', () => {
    const resultado = filtrarLivros(mockLivros, 'inexistente');
    expect(resultado).toHaveLength(0);
  });
});

describe('Regras de Negócio - Carrinho e Pagamento', () => {
  it('deve calcular o valor total e quantidade total corretamente', () => {
    const itens = [
      { id: '1', preco: 50, quantidade: 2 },
      { id: '2', preco: 100, quantidade: 1 },
    ];
    expect(calcularTotalCarrinho(itens)).toBe(200);
    expect(calcularQuantidadeTotal(itens)).toBe(3);
  });

  it('deve identificar cartão com todos os dígitos iguais como tentativa de golpe', () => {
    expect(todosDigitosIguais('1111 1111 1111 1111')).toBe(true);
    expect(todosDigitosIguais('4532 0151 1283 0366')).toBe(false);
  });

  it('deve formatar valores em Real brasileiro', () => {
    expect(formatarMoeda(49.9)).toContain('49,90');
  });
});
