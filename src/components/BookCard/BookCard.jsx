// src/components/BookCard/BookCard.jsx (CORRIGIDO PARA LEITURA DO TÍTULO)
import React from 'react';
import { Link } from 'react-router-dom';
import './BookCard.css'; 

// Ícone SVG de Estrela (Copiado do BookDetail, usa cores globais)
const StarIcon = ({ filled, size = '16' }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill={filled ? "#ffc107" : "none"} 
        stroke={filled ? "#ffc107" : "var(--color-text-light-subtle)"} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
);

const renderRatingStars = (rating) => {
    const numRating = Math.max(0, Math.min(5, Math.round(rating || 0)));
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        stars.push(<StarIcon key={i} filled={i <= numRating} size="14" />);
    }
    return stars;
};


function BookCard({ book }) {
    if (!book) return null;
    
    const bookId = book.id || book._id;
    // URL de placeholder para fallback se a API não fornecer coverUrl (2:3 aspect ratio)
    const coverUrl = book.coverUrl || 'https://placehold.co/250x375/3d3d3d/f0f0f0?text=CAPA';
    const displayRating = book.averageRating || book.rating || 0;


    if (!bookId) {
        return (
            <div className="book-card-container" style={{ backgroundColor: '#550000', color: 'white', height: 'auto' }}>
                <p>ERRO: ID ausente</p>
            </div>
        );
    }

    return ( 
        <Link to={`/book/${bookId}`} className="book-card-link"> 
            <div className="book-card-container"> 
                
                {/* Imagem da Capa do Livro */}
                <img 
                    src={coverUrl} 
                    alt={`Capa do livro ${book.title}`} 
                    className="book-cover-image" 
                />

                {/* Informações na parte inferior do card */}
                <div className="book-card-info">
                    
                    {/* ⬅️ 1. Título do Livro (Foco Principal) */}
                    <p className="book-title">{book.title}</p>
                    
                    {/* 2. Autor (Secundário) */}
                    <p className="book-author">{book.author || 'Autor Desconhecido'}</p>
                    
                    {/* 3. Rating (Estrelas) */}
                    <div className="book-rating-stars">
                        {renderRatingStars(displayRating)}
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default BookCard;