// src/pages/Favorites/Favorites.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
// ⬅️ CORREÇÃO: Importamos listFavorites do serviço
import { listFavorites } from '../../services/favoriteService.js'; 
import BookCard from '../../components/BookCard/BookCard';
import './Favorites.css'; 

function Favorites() {
    const { isAuthenticated, loading: authLoading, getToken } = useAuth();
    const [favoriteBooks, setFavoriteBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFavorites = async () => {
            // Não carrega se a autenticação ainda não terminou OU se o usuário não estiver logado
            if (authLoading) return;
            
            setLoading(true);

            if (!isAuthenticated) {
                setLoading(false);
                return;
            }

            try {
                const token = getToken();
                // ⬅️ Busca a lista de favoritos
                const favorites = await listFavorites(token);
                
                // favorites é esperado como um array de objetos que contêm {book: {dados do livro}}
                const books = favorites
                    .map(fav => fav.book)
                    .filter(book => book); // Filtra itens nulos

                setFavoriteBooks(books);

            } catch (error) {
                console.error("Erro ao buscar favoritos:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchFavorites();
    }, [authLoading, isAuthenticated, getToken]);


    if (authLoading || loading) {
        return <div className="loading-state">Carregando seus favoritos...</div>;
    }

    if (!isAuthenticated) {
        return <div className="error-state">Você precisa estar logado para ver seus favoritos.</div>;
    }

    return (
        <div className="favorites-page">
            <h1 className="favorites-title">❤️ Seus Livros Favoritos</h1>

            {favoriteBooks.length === 0 ? (
                <p className="empty-list-message">
                    Você ainda não adicionou nenhum livro aos favoritos.
                </p>
            ) : (
                <div className="book-card-list">
                    {favoriteBooks.map(book => (
                        <BookCard
                            key={book._id || book.id}
                            book={book}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Favorites;