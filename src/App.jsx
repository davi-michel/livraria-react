// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/templates/Layout';
import { Livros } from './pages/Livros';
import { DetalheLivro } from './pages/DetalheLivro';
import { Carrinho } from './pages/Carrinho';
import { Pagamento } from './pages/Pagamento';
import { Sucesso } from './pages/Sucesso';
import { Falha } from './pages/Falha';
import { NaoEncontrada } from './pages/NaoEncontrada';
import { RotaPrivada } from './routes/RotaPrivada';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/livros" replace />} />
        <Route path="/livros" element={<Livros />} />
        <Route path="/livros/:id" element={<DetalheLivro />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route
          path="/pagamento"
          element={
            <RotaPrivada>
              <Pagamento />
            </RotaPrivada>
          }
        />
        <Route path="/sucesso" element={<Sucesso />} />
        <Route path="/falha" element={<Falha />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  );
}
