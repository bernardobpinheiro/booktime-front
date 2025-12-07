// src/services/authService.js

import { AUTH_API_URL } from '../config/api';

/**
 * Função para registrar um novo usuário
 */
export const registerUser = async (username, email, password) => {
    // 1. Definição da URL completa
    const url = `${AUTH_API_URL}/register`; // Rota esperada no backend: POST /api/auth/register

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, email, password }),
        });

        const data = await response.json();

        // 2. CRUCIAL: Se a resposta NÃO for OK (ex: status 409 Conflict ou 400 Bad Request)
        if (!response.ok) {
            // A mensagem de erro do backend (ex: "Email já em uso") é lançada aqui.
            // Se o backend enviar um objeto de erro, pegue a propriedade .message.
            throw new Error(data.message || 'Falha no registro: Erro desconhecido.');
        }

        // 3. Retorna os dados do usuário/token (se sucesso)
        return data; 

    } catch (error) {
        // Lança o erro capturado (seja de rede ou o erro do backend) para ser pego no Register.jsx
        throw error;
    }
};

// Você pode adicionar a função de login aqui também.
// export const loginUser = async (email, password) => { ... };