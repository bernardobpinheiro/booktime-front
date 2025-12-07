// src/App.jsx
import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';

import Home from './pages/Home/Home';
import LatestReviews from './pages/LatestReviews/LatestReviews'; 
// ⬅️ CORREÇÃO: Importa o componente Favorites (corrigido o caminho)
import Favorites from './pages/Favorites/Favorites.jsx'; 
import BookDetail from './pages/BookDetail/BookDetail';
import Login from './pages/Auth/Login'; 
import Register from './pages/Auth/Register'; 
import { useAuth } from './context/AuthContext'; 

// Função para obter a URL da logo de forma segura
const getLogoUrl = () => {
  return `${import.meta.env.BASE_URL}minhaLogo.png`;
};

function App() {
  const { isAuthenticated, user, loading, logout } = useAuth();
  
  const navigate = useNavigate(); 
  
  const handleLogout = () => {
    logout(); 
    navigate('/login'); 
  };
  
  if (loading) {
    return <div style={{ color: 'white', textAlign: 'center', padding: '50px' }}>Iniciando a aplicação...</div>;
  }
  
  const displayUsername = user?.username || user?.email || 'Visitante';
  
  return (
    <> 
      <header style={{ 
        padding: '15px 30px', 
        backgroundColor: '#161616', 
        borderBottom: '1px solid #333', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        color: '#f0f0f0' 
      }}>

        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          width: '100%', 
          maxWidth: '1200px' 
        }}>
          
          {/* LINKS PRINCIPAIS (Esquerda) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            
            {/* LOGO */}
            <Link to="/" style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
              }}>
                <img 
                    src={getLogoUrl()} 
                    alt="Logo do Book Reader" 
                    style={{ height: '70px', width: 'auto', borderRadius: '4px' }}
                />
            </Link> 
            
            <Link 
              to="/ultimas-avaliacoes" 
              className="nav-link-secondary"
              style={{ fontSize: '1.1em', fontWeight: 'bold' }}
            >
              ÚLTIMAS AVALIAÇÕES
            </Link>
            
            {/* NOVO: Link para a página de favoritos */}
            {isAuthenticated && (
                <Link 
                  to="/favoritos" 
                  className="nav-link-secondary"
                  style={{ fontSize: '1.1em', fontWeight: 'bold' }}
                >
                  FAVORITOS
                </Link>
            )}

          </div>
          
          {/* STATUS DO USUÁRIO / LINKS DE AUTENTICAÇÃO (Direita) */}
          <div style={{ fontSize: '1em', display: 'flex', alignItems: 'center', gap: '15px' }}>
            {isAuthenticated ? ( 
              <>
                <span style={{ color: '#aaa' }}>Olá, {displayUsername}!</span>
                <button 
                  onClick={handleLogout} 
                  className="header-logout-button" 
                  style={{ padding: '8px 12px' }} 
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link to="/login">ENTRAR</Link> 
                <Link to="/register" className="register-button">REGISTRAR</Link>
              </>
            )}
          </div>
        </div> 

      </header>

      <main className="app-main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ultimas-avaliacoes" element={<LatestReviews />} />
          {/* Rota para a página de favoritos */}
          <Route path="/favoritos" element={<Favorites />} /> 
          <Route path="/book/:id" element={<BookDetail />} /> 
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      
    </>
  );
}

export default App;