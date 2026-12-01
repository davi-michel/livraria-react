// src/components/templates/Layout.jsx
import { Outlet } from 'react-router-dom';
import { Header } from '../organisms/Header';

export function Layout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main className="container" style={{ flex: 1, width: '100%' }}>
        <Outlet />
      </main>
      <footer className="footer">
        <p>Livraria React &copy; 2026 - Projeto Avaliativo Módulo 02</p>
      </footer>
    </div>
  );
}
