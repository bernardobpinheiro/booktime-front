// src/services/reviewService.js
import { BASE_API_URL } from '../config/api';

const REVIEWS_API_URL = `${BASE_API_URL}/reviews`;

// =========================================================================
// MOCK DATA: Dados de Simulação
// =========================================================================

// MOCK: Reviews simples (usada no BookDetail.jsx)
// 💡 Adicionado campo user._id (ID do autor da review) para simular o login do Motelo
const mockReviews = [
    { _id: 'r_gandalf', bookId: 'mock-book-id', user: { _id: 'u999', username: 'Gandalf' }, rating: 5, comment: 'O melhor livro já escrito! A jornada é épica.', createdAt: '2024-01-10T00:00:00.000Z' },
    { _id: 'r_motelo', bookId: 'mock-book-id', user: { _id: 'u001', username: 'Motelo' }, rating: 5, comment: 'Excelente, me trouxe outra perspectiva sobre o TCC.', createdAt: '2025-12-06T00:00:00.000Z' }, // ⬅️ Motelo (ID simulado: u001)
    { _id: 'r_frodo', bookId: 'mock-book-id', user: { _id: 'u998', username: 'Frodo' }, rating: 4, comment: 'Pesado, mas valeu a pena para ver o final.', createdAt: '2024-03-22T00:00:00.000Z' },
    { _id: 'r_snowball', bookId: 'mock-book-id', user: { _id: 'u997', username: 'Snowball' }, rating: 5, comment: 'Uma sátira genial sobre o poder.', createdAt: '2024-05-01T00:00:00.000Z' },
];

// NOVO MOCK: Reviews que vêm "populadas" com os dados do livro
const mockLatestReviews = [
    { 
        _id: 'r10', createdAt: '2025-12-01', rating: 5, comment: 'Este livro é a perfeição em forma de história.', user: { username: 'MariaLê' }, 
        book: { _id: 'b1', title: 'A Sociedade do Anel', author: 'Tolkien', coverUrl: 'https://placehold.co/100x150/4a352a/e6e6e6?text=LIVRO+A' } 
    },
    { 
        _id: 'r11', createdAt: '2025-11-28', rating: 4, comment: 'Boa sátira, mas o final foi um pouco rápido.', user: { username: 'PedroCrítico' }, 
        book: { _id: 'b2', title: 'A Fazenda dos Bichos', author: 'Orwell', coverUrl: 'https://placehold.co/100x150/2b1b11/fff?text=LIVRO+B' } 
    },
    { 
        _id: 'r12', createdAt: '2025-11-25', rating: 3, comment: 'Demorei para engatar na leitura, mas valeu a pena.', user: { username: 'AnaLeitora' }, 
        book: { _id: 'b3', title: 'O Código da Matriz', author: 'Desconhecido', coverUrl: 'https://placehold.co/100x150/161616/f0f0f0?text=LIVRO+C' } 
    },
];

/**
 * Função para buscar as últimas avaliações (populadas com o livro)
 * Rota esperada no Backend: GET /api/reviews/latest
 */
export const getLatestReviews = async () => {
    try {
        const response = await fetch(`${REVIEWS_API_URL}/latest`);
        
        if (!response.ok) {
            throw new Error(`Erro ao buscar avaliações recentes: ${response.status}`);
        }
        
        return await response.json();
        
    } catch (error) {
        console.error(`MOCK: Erro ao buscar avaliações recentes. Usando simulação.`, error.message);
        return mockLatestReviews;
    }
};

/**
 * Função para criar uma nova avaliação (Review)
 */
export const createReview = async (reviewData, token) => {
    if (!token) throw new Error("Token de autenticação ausente. Faça login.");
    
    try {
        const response = await fetch(REVIEWS_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify(reviewData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Falha ao criar avaliação.');
        }

        return data; 

    } catch (error) {
        console.error("Erro na criação da avaliação:", error.message);
        
        // Simulação temporária em caso de erro (para testar o Front-end):
        await new Promise(resolve => setTimeout(resolve, 50));
        return { 
            _id: Math.random().toString(), 
            ...reviewData, 
            user: { _id: 'u001', username: 'Motelo' }, // Simula o usuário logado
            createdAt: new Date().toISOString()
        };
    }
};

/**
 * Função para buscar avaliações de um livro por ID
 * Rota esperada no Backend: GET /api/reviews/book/:bookId
 */
export const getReviewsByBookId = async (bookId) => {
    if (!bookId) {
        console.warn("Tentativa de buscar reviews com ID do livro nulo.");
        return [];
    }

    try {
        const response = await fetch(`${REVIEWS_API_URL}/book/${bookId}`);

        if (response.status === 404) {
             throw new Error(`Rota de reviews não encontrada (404) ou Backend offline. ID: ${bookId}`);
        }

        if (!response.ok) {
            throw new Error(`Erro ao buscar reviews: ${response.status}`);
        }

        const data = await response.json();
        return data;
        
    } catch (error) {
        console.error(`Erro ao buscar reviews para ${bookId}. Usando MOCK:`, error.message);
        
        // Retorna MOCK com o ID do Motelo (u001) para testes
        return mockReviews.filter(r => r.bookId === 'mock-book-id'); 
    }
};


/**
 * ⬅️ NOVO: Função para deletar uma avaliação por ID
 * Rota esperada no Backend: DELETE /api/reviews/:reviewId
 */
export const deleteReview = async (reviewId, token) => {
    if (!token) throw new Error("Token de autenticação ausente. Faça login.");
    
    try {
        const response = await fetch(`${REVIEWS_API_URL}/${reviewId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}` // Autorização é crucial para esta rota
            },
        });

        if (response.status === 401 || response.status === 403) {
            throw new Error('Não autorizado. Você só pode deletar suas próprias avaliações.');
        }

        if (!response.ok) {
            // Tenta obter mensagem de erro se o corpo estiver presente
            const errorData = await response.json().catch(() => ({ message: `Falha ao deletar review: Status ${response.status}` }));
            throw new Error(errorData.message);
        }

        // Retorna o status de sucesso (geralmente 204 No Content ou 200 OK)
        return true; 

    } catch (error) {
        console.error("Erro na exclusão da avaliação:", error.message);
        throw error;
    }
};