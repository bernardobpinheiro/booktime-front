// src/services/bookService.js (AGORA COM MOCKS DE BACKUP)
import { BASE_API_URL } from '../config/api';

// Usamos a URL fixa que você está usando
const API_URL = 'http://localhost:3000/api/books'; 

// =========================================================================
// MOCK DATA: Dados de simulação para usar quando a API falhar
// =========================================================================
const getMockBooks = () => {
    // Retorna uma lista de livros de teste
    return [
        { 
            id: 'mock1', 
            title: 'O Enigma do Código', 
            author: 'A. I. Generator', 
            rating: 4.5, 
            coverUrl: 'https://placehold.co/250x375/3d3d3d/f0f0f0?text=CAPA+1' 
        },
        { 
            id: 'mock2', 
            title: 'Viagem ao Centro do CSS', 
            author: 'Júlio Verne Jr.', 
            rating: 5, 
            coverUrl: 'https://placehold.co/250x375/4a352a/e6e6e6?text=CAPA+2' 
        },
        { 
            id: 'mock3', 
            title: 'O Grande Gatsby da Web', 
            author: 'F. Scott Front-end', 
            rating: 3.8, 
            coverUrl: 'https://placehold.co/250x375/2b1b11/fff?text=CAPA+3' 
        },
        { 
            id: 'mock4', 
            title: 'A Arte da Limpeza de Código', 
            author: 'Jane Doe', 
            rating: 4.2, 
            coverUrl: 'https://placehold.co/250x375/161616/f0f0f0?text=CAPA+4' 
        },
    ];
};

// =========================================================================
// 1. FUNÇÃO PARA BUSCAR TODOS OS LIVROS (USANDO API REAL OU MOCK)
// =========================================================================
export const getBooks = async () => {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            // Se a API falhar, lança o erro, que será pego no bloco catch
            throw new Error(`Erro no Backend! Status: ${response.status}`);
        }
        
        const data = await response.json();
        return data; 
        
    } catch (error) {
        console.error("Erro ao buscar livros na API. Exibindo Mocks de Backup:", error);
        
        // ⬅️ RETORNA MOCK DATA SE HOUVER FALHA DE API!
        return getMockBooks(); 
    }
};

// =========================================================================
// 2. FUNÇÃO PARA BUSCAR UM ÚNICO LIVRO POR ID (USANDO API REAL OU MOCK)
// =========================================================================
export const getBookById = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        
        if (response.status === 404) {
             return null; 
        }

        if (!response.ok) {
            throw new Error(`Erro no Backend! Status: ${response.status}`);
        }

        const book = await response.json();
        return book;

    } catch (error) {
        console.error("Erro ao buscar livro por ID na API:", error);
        
        // Se a busca por ID falhar, retorna um mock específico (opcional)
        const mockBook = getMockBooks().find(b => b.id === id);
        return mockBook || null;
    }
};