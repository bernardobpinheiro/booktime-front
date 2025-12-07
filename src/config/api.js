// src/config/api.js

// O endereço base do seu Backend (rodando na porta 3000)
export const BASE_API_URL = 'http://localhost:3000/api';

// Exportamos o caminho da Autenticação para uso no Contexto
export const AUTH_API_URL = `${BASE_API_URL}/auth`;
// Exportamos o caminho dos Livros para uso no Service
export const BOOKS_API_URL = `${BASE_API_URL}/books`;