// src/pages/LatestReviews/LatestReviewItem.jsx (ASSUMIDA A CORREÇÃO DE LOGIC)
import React from 'react';
import { Link } from 'react-router-dom';
import './LatestReviews.css'; 

// Ícone SVG de Estrela (Copiado do BookDetail)
const StarIcon = ({ filled }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="16" 
        height="16" 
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
        stars.push(<StarIcon key={i} filled={i <= numRating} />);
    }
    return stars;
};

const formatDate = (dateString) => {
    if (!dateString) return 'Data Desconhecida';
    try {
        return new Date(dateString).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch {
        return 'Data Inválida';
    }
};

function LatestReviewItem({ review }) {
    if (!review || !review.book) return null;
    
    const book = review.book;
    const coverUrl = book.coverUrl || 'https://placehold.co/100x150/3d3d3d/f0f0f0?text=CAPA';
    const reviewDate = formatDate(review.createdAt || review.date);
    
    // ⬅️ CORREÇÃO: Prioriza review.user.username (populado pelo backend)
    const username = review.user?.username || review.username || 'Usuário Anônimo'; 

    return (
        <div className="latest-review-item">
            {/* CAPA DO LIVRO (Lateral Esquerda) */}
            <Link to={`/book/${book._id || book.id}`} className="review-book-cover">
                <img src={coverUrl} alt={`Capa de ${book.title}`} />
            </Link>

            {/* CONTEÚDO DA REVIEW E DETALHES DO LIVRO (Direita) */}
            <div className="review-content-area">
                
                {/* 1. Nome do Usuário, Nota e Data */}
                <div className="review-meta">
                    <span className="review-username">{username}</span>
                    {/* ⬅️ Removido o "avaliou em" para ser minimalista, como a foto */}
                    <span className="review-date">{reviewDate}</span> 
                </div>
                
                {/* 2. Título do Livro (Link Grande) */}
                <h3 className="review-book-title">
                    <Link to={`/book/${book._id || book.id}`}>{book.title}</Link>
                </h3>
                
                {/* 3. Estrelas e Comentário */}
                <div className="review-rating-line">
                    <div className="review-stars-list">
                        {renderRatingStars(review.rating)}
                    </div>
                </div>

                <p className="review-comment-text">"{review.comment}"</p>
            </div>
        </div>
    );
}

export default LatestReviewItem;