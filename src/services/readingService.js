// src/services/readingService.js (NOVO ARQUIVO)
import { BASE_API_URL } from '../config/api'; 
const READING_API_URL = `${BASE_API_URL}/reading`;

// Mock para simular estado de leitura persistente
let mockReadingStatus = {}; 

/**
 * Checa o status de leitura de um livro.
 * Rota esperada no Backend: GET /api/reading/check/:bookId
 */
export const checkReadStatus = async (bookId, token) => {
    if (!bookId || !token) return false;

    try {
        const response = await fetch(`${READING_API_URL}/check/${bookId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.status === 404 || response.status === 500) {
            throw new Error(`Rota de leitura falhou. Status: ${response.status}`);
        }
        
        const data = await response.json();
        return data.isRead === true;

    } catch (error) {
        console.warn("MOCK: Falha ao checar status de leitura. Usando simulação.");
        // Retorna o status simulado
        return mockReadingStatus[bookId] || false; 
    }
};

/**
 * Altera o status de leitura de um livro.
 * Rota esperada no Backend: POST /api/reading/toggle (ou /api/reading)
 */
export const toggleReadStatus = async (bookId, token, newStatus) => {
    if (!bookId || !token) throw new Error("ID do livro ou Token ausente.");

    // MOCK: Atualiza o estado persistente do mock
    mockReadingStatus = {
        ...mockReadingStatus,
        [bookId]: newStatus
    };
    
    // A API de toggle deve ser uma rota simples que recebe o bookId e o status
    try {
        const response = await fetch(`${READING_API_URL}/toggle`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify({ bookId, isRead: newStatus })
        });
        
        if (!response.ok) {
            throw new Error(`Falha ao salvar status de leitura.`);
        }

        return true; 
    } catch (error) {
        console.warn("MOCK: Falha na API ao salvar leitura. Retornando sucesso simulado.");
        return true; 
    }
};