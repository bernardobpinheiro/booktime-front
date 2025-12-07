// src/components/ReviewItem/ReviewItem.jsx
import React from 'react';
import './ReviewItem.css';

// Ícone SVG de Estrela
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

// Função auxiliar para renderizar estrelas
const renderRatingStars = (rating) => {
    const numRating = Math.max(0, Math.min(5, Math.round(rating || 0)));
    const stars = [];
    const maxStars = 5;
    
    for (let i = 1; i <= maxStars; i++) {
        stars.push(<StarIcon key={i} filled={i <= numRating} size="20" />);
    }
    return stars;
};

// Função para formatar a data
const formatDate = (dateString) => {
    if (!dateString) return 'Data Desconhecida';
    try {
        return new Date(dateString).toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch {
        return 'Data Inválida';
    }
};


// ⬅️ ATUALIZADO: Recebe currentUserId, onEdit e onDelete
function ReviewItem({ review, currentUserId, onEdit, onDelete }) {
    // ID do autor da avaliação. Verifica user._id ou o campo _id direto
    const reviewAuthorId = review.user?._id || review.user?.id || review.authorId; 
    
    // Verifica se o usuário logado é o autor. Use uma comparação estrita.
    const isOwner = currentUserId && reviewAuthorId && (currentUserId === reviewAuthorId);

    const username = review.user?.username || review.username || 'Usuário Anônimo';
    const reviewDate = formatDate(review.createdAt || review.date); 
    
    // Handler de Deleção
    const handleDeleteClick = () => {
        if (window.confirm(`Tem certeza que deseja excluir sua avaliação para ${username}?`)) {
            onDelete(review._id || review.id);
        }
    };
    
    // Handler de Edição (apenas loga, a implementação do modal/formulário fica no BookDetail)
    const handleEditClick = () => {
        onEdit(review);
    };


    return (
        <div className="review-item">
            <div className="review-header">
                
                <span className="review-username">{username}</span>
                
                <div className="rating-and-actions">
                    {/* ⬅️ RENDERIZAÇÃO CONDICIONAL DOS BOTÕES */}
                    {isOwner && (
                        <div className="owner-actions">
                            <button className="btn-action edit" onClick={handleEditClick}>
                                Editar
                            </button>
                            <button className="btn-action delete" onClick={handleDeleteClick}>
                                Excluir
                            </button>
                        </div>
                    )}
                    
                    {/* Estrelas */}
                    <div className="review-rating-stars">
                        {renderRatingStars(review.rating)}
                    </div>
                </div>
            </div>
            
            <p className="review-comment">{review.comment}</p>
            
            <span className="review-date">{reviewDate}</span>
        </div>
    );
}

export default ReviewItem;