// src/components/ReviewForm/ReviewForm.jsx
import React, { useState } from 'react';
import './ReviewForm.css';

// ⬅️ Cores fixas para a estrela (resolução de escopo)
const STAR_FILL_COLOR = '#ffc107'; 
const STAR_STROKE_COLOR = '#f0f0f0'; 


// Componente Estrela Clicável (Input)
const StarInputIcon = ({ index, rating, hoverRating, onMouseEnter, onMouseLeave, onClick }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="36" 
        height="36" 
        viewBox="0 0 24 24" 
        fill={(index <= rating || index <= hoverRating) ? STAR_FILL_COLOR : "none"} 
        stroke={(index <= rating || index <= hoverRating) ? STAR_FILL_COLOR : STAR_STROKE_COLOR} 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        onMouseEnter={() => onMouseEnter(index)}
        onMouseLeave={() => onMouseLeave(0)}
        onClick={() => onClick(index)}
        style={{ cursor: 'pointer', transition: 'fill 0.1s, stroke 0.1s' }}
    >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
);


function ReviewForm({ bookId, onSubmit }) {
    const [rating, setRating] = useState(0); 
    const [comment, setComment] = useState('');
    const [hoverRating, setHoverRating] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Função chamada ao clicar em "Enviar"
    const handleSubmit = async (e) => {
        e.preventDefault(); 

        if (rating === 0) {
             console.error("Erro: Por favor, selecione uma nota.");
             return;
        }

        setIsSubmitting(true);

        const reviewData = { 
            bookId: bookId, 
            rating: rating, 
            comment: comment,
        };

        try {
            await onSubmit(reviewData); 
            
            setRating(0);
            setComment('');
        } catch (error) {
            console.error("Falha na submissão do formulário:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const ratingStars = [1, 2, 3, 4, 5];

    return (
        <form onSubmit={handleSubmit} className="review-form">
            <h3 style={{ color: STAR_STROKE_COLOR }}>Dê a sua Nota</h3>
            
            {/* INPUT DE ESTRELAS CLICÁVEIS */}
            <div className="review-rating-input">
                <p className="input-label">Nota:</p>
                
                <div className="star-rating-container">
                    {ratingStars.map(index => (
                        <StarInputIcon
                            key={index}
                            index={index}
                            rating={rating}
                            hoverRating={hoverRating}
                            onMouseEnter={setHoverRating}
                            onMouseLeave={setHoverRating}
                            onClick={setRating}
                        />
                    ))}
                </div>
                
                {/* Exibe a nota selecionada */}
                <p className="selected-rating">
                    {rating > 0 
                        ? `Nota Selecionada: ${rating} / 5` 
                        : 'Clique nas estrelas para avaliar (Obrigatório)'
                    }
                </p>
            </div>

            {/* Textarea para o Comentário */}
            <div className="form-group">
                <label htmlFor="comment">Seu Comentário:</label>
                <textarea
                    id="comment"
                    rows="4"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Escreva sua avaliação detalhada aqui..."
                ></textarea>
            </div>

            {/* Botão de Envio */}
            <button type="submit" disabled={isSubmitting || rating === 0}>
                {isSubmitting ? 'Enviando...' : 'Enviar Avaliação'}
            </button>
        </form>
    );
}

export default ReviewForm;