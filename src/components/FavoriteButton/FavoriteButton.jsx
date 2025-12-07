// src/components/FavoriteButton/FavoriteButton.jsx (CORRIGIDO PARA CLIQUE)
import React, { useState, useEffect } from 'react';
import { checkFavoriteStatus, toggleFavorite } from '../../services/favoriteService';
import { useAuth } from '../../context/AuthContext';
import './FavoriteButton.css'; 

const HeartIcon = ({ isFavorite }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill={isFavorite ? "#e74c3c" : "none"} 
        stroke={isFavorite ? "#e74c3c" : "currentColor"} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
    </svg>
);


function FavoriteButton({ bookId }) {
    const { isAuthenticated, getToken } = useAuth();
    const [isFavorite, setIsFavorite] = useState(false);
    const [loading, setLoading] = useState(false);

    // ⬅️ CLÁUSULA DE PROTEÇÃO: Não renderize o botão se o ID for nulo
    if (!bookId) return null; 

    // Efeito para carregar o status do favorito
    useEffect(() => {
        const loadStatus = async () => {
            // Se o usuário não estiver logado, não faz a requisição de status
            if (!isAuthenticated) {
                setIsFavorite(false);
                return;
            }
            
            setLoading(true);
            try {
                const token = getToken();
                const status = await checkFavoriteStatus(bookId, token);
                setIsFavorite(status);
            } catch (error) {
                console.error("Erro ao verificar status de favorito (MOCK USADO):", error);
            } finally {
                setLoading(false);
            }
        };

        loadStatus();
        // O bookId está garantido aqui, pois já passou pelo if (!bookId) return null
    }, [bookId, isAuthenticated, getToken]);

    const handleToggle = async () => {
        if (!isAuthenticated) {
            console.warn("Usuário deve estar logado para adicionar favoritos.");
            return;
        }
        if (loading) return;

        setLoading(true);
        try {
            const token = getToken();
            const newStatus = await toggleFavorite(bookId, token, !isFavorite);
            setIsFavorite(newStatus);
        } catch (error) {
            console.error("Falha ao alternar favorito (MOCK USADO):", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button 
            onClick={handleToggle} 
            className={`favorite-button ${isFavorite ? 'favorite' : ''}`}
            // ⬅️ CORREÇÃO: O botão só é desabilitado se estiver carregando
            disabled={loading} 
            title={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
            {loading ? (
                'Processando...' 
            ) : (
                <>
                    <HeartIcon isFavorite={isFavorite} />
                    {isFavorite ? ' Favorito' : ' Favoritar'}
                </>
            )}
        </button>
    );
}

export default FavoriteButton;