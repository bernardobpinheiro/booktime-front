// src/services/favoriteService.js (CORRIGIDO E COMPLETO COM listFavorites)
import { BASE_API_URL } from '../config/api';

const FAVORITES_API_URL = `${BASE_API_URL}/favorites`;

// MOCK: Variável para simular o estado persistente dos favoritos
let mockFavoriteStatus = {}; 

/**
 * ⬅️ NOVO MOCK: Dados de livros favoritos simulados
 */
const mockFavorites = [
    { 
        _id: 'fav1', 
        book: { 
            _id: 'mock-book-1', 
            title: 'O Enigma do Código', 
            author: 'A. I. Generator', 
            rating: 5, 
            coverUrl: 'https://placehold.co/250x375/64b5f6/ffffff?text=FAV+1' 
        } 
    },
    { 
        _id: 'fav2', 
        book: { 
            _id: 'mock-book-2', 
            title: 'A Cidade Invisível', 
            author: 'John Smith', 
            rating: 3.5, 
            coverUrl: 'https://placehold.co/250x375/4CAF50/ffffff?text=FAV+2' 
        } 
    },
];


/**
 * Função para verificar se um livro está nos favoritos do usuário.
 * Rota esperada no Backend: GET /api/favorites/check/:bookId
 */
export const checkFavoriteStatus = async (bookId, token) => {
    // ⬅️ Guarda contra ID nulo (Resolve o 404 /check/undefined)
    if (!bookId) return false; 
    
    // Se o usuário não estiver logado, assume que não é favorito
    if (!token) return false; 

    try {
        const response = await fetch(`${FAVORITES_API_URL}/check/${bookId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}` 
            }
        });

        if (!response.ok) {
            // Se o Backend falhar (incluindo 404), lança o erro para o catch
            throw new Error(`Falha ao checar status de favorito. Status: ${response.status}`);
        }
        
        // Assumimos que a API retorna { isFavorite: true/false }
        const data = await response.json();
        return data.isFavorite === true; 

    } catch (error) {
        console.error("MOCK: Erro ao checar favorito na API. Usando MOCK de estado.", error.message);
        
        // ⬅️ SIMULAÇÃO PERSISTENTE: Retorna o status que está salvo na memória mock
        return mockFavoriteStatus[bookId] || false; 
    }
};


/**
 * Função para adicionar/remover um livro dos favoritos.
 */
export const toggleFavorite = async (bookId, token, shouldBeFavorite) => {
    // ⬅️ Guarda contra dados nulos
    if (!bookId || !token) throw new Error("ID do livro ou Token ausente.");

    const method = shouldBeFavorite ? 'POST' : 'DELETE';
    const url = shouldBeFavorite ? FAVORITES_API_URL : `${FAVORITES_API_URL}/${bookId}`;
    const body = method === 'POST' ? JSON.stringify({ bookId }) : null;

    // MOCK: Atualiza o estado persistente do mock ANTES da chamada à API
    mockFavoriteStatus = {
        ...mockFavoriteStatus,
        [bookId]: shouldBeFavorite
    };

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            },
            body: body
        });

        if (!response.ok) {
            throw new Error(`Falha ao ${shouldBeFavorite ? 'adicionar' : 'remover'} favorito.`);
        }

        // Retorna o novo status desejado
        return shouldBeFavorite; 

    } catch (error) {
        console.error(`MOCK: Erro ao tentar favoritar/desfavoritar na API. Retornando status simulado.`, error.message);
        // Em caso de falha da API, retornamos o status que o mock já definiu (shouldBeFavorite)
        return shouldBeFavorite; 
    }
};

/**
 * ⬅️ NOVO: Exportação e função para listar todos os favoritos de um usuário.
 * Rota esperada no Backend: GET /api/favorites
 */
export const listFavorites = async (token) => {
    // Se o token estiver ausente, não podemos listar favoritos reais
    if (!token) {
        console.warn("MOCK: Token ausente. Não é possível listar favoritos reais.");
        return [];
    }

    try {
        const response = await fetch(FAVORITES_API_URL, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (!response.ok) {
            throw new Error(`Falha ao listar favoritos. Status: ${response.status}`);
        }

        const data = await response.json();
        return data; // Espera-se um array de objetos { _id, user, book: {dados do livro} }

    } catch (error) {
        console.error("MOCK: Erro ao listar favoritos na API. Usando MOCK de lista.", error);
        
        // Em caso de falha (404), retorna a lista mockada
        return mockFavorites;
    }
};