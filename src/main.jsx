// src/main.jsx (CORRIGIDO)
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css' 

// 1. Importamos o BrowserRouter
import { BrowserRouter } from 'react-router-dom'
// Importamos o Provedor de Autenticação
import { AuthProvider } from './context/AuthContext' 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. ENVOLVEMOS TUDO com o BrowserRouter */}
    <BrowserRouter>
      {/* 3. ENVOLVEMOS o App com o AuthProvider */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)