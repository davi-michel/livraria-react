// src/pages/Pagamento.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCarrinho } from '../hooks/useCarrinho';
import { formatarMoeda } from '../utils/moeda';
import { todosDigitosIguais } from '../utils/pagamento';

const esquemaPagamento = z.object({
  titular: z.string().trim().min(3, 'Informe o nome do titular do cartão.'),
  numeroCartao: z
    .string()
    .transform((val) => val.replace(/[\s-]/g, ''))
    .refine((val) => /^\d{16}$/.test(val), 'O cartão deve conter exatamente 16 dígitos.'),
  validade: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Validade inválida. Use o formato MM/AA com mês entre 01 e 12.'),
  cvv: z.string().regex(/^\d{3}$/, 'O CVV deve conter exatamente 3 dígitos.'),
});

export function Pagamento() {
  const { valorTotal, limparCarrinho } = useCarrinho();
  const [processando, setProcessando] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(esquemaPagamento),
  });

  async function onSubmit(dados) {
    setProcessando(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (todosDigitosIguais(dados.numeroCartao)) {
      setProcessando(false);
      navigate('/falha');
      return;
    }

    limparCarrinho();
    setProcessando(false);
    navigate('/sucesso');
  }

  return (
    <section className="card" style={{ maxWidth: '480px', margin: '1rem auto' }}>
      <h1>Pagamento</h1>
      <p>Total a pagar: <strong>{formatarMoeda(valorTotal)}</strong></p>

      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div>
          <label htmlFor="titular">Nome do Titular</label>
          <input id="titular" className="input-campo" {...register('titular')} />
          {errors.titular && <p className="erro-texto">{errors.titular.message}</p>}
        </div>

        <div>
          <label htmlFor="numeroCartao">Número do Cartão (16 dígitos)</label>
          <input id="numeroCartao" className="input-campo" placeholder="0000 0000 0000 0000" {...register('numeroCartao')} />
          {errors.numeroCartao && <p className="erro-texto">{errors.numeroCartao.message}</p>}
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <div style={{ flex: 1 }}>
            <label htmlFor="validade">Validade (MM/AA)</label>
            <input id="validade" className="input-campo" placeholder="12/28" {...register('validade')} />
            {errors.validade && <p className="erro-texto">{errors.validade.message}</p>}
          </div>
          <div style={{ flex: 1 }}>
            <label htmlFor="cvv">CVV</label>
            <input id="cvv" className="input-campo" placeholder="123" {...register('cvv')} />
            {errors.cvv && <p className="erro-texto">{errors.cvv.message}</p>}
          </div>
        </div>

        <button type="submit" className="btn" disabled={processando}>
          {processando ? 'Processando compra...' : 'Confirmar pagamento'}
        </button>
      </form>
    </section>
  );
}
