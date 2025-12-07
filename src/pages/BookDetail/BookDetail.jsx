// src/pages/BookDetail/BookDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBookById } from '../../services/bookService'; 
import ReviewForm from '../../components/ReviewForm/ReviewForm';
import ReviewItem from '../../components/ReviewItem/ReviewItem';
import FavoriteButton from '../../components/FavoriteButton/FavoriteButton';
import { useAuth } from '../../context/AuthContext';
import { getReviewsByBookId, createReview } from '../../services/reviewService';
import { checkReadStatus, toggleReadStatus } from '../../services/readingService';
import './BookDetail.css'; 

// ⬅️ CONSTANTES: Cores fixas para o SVG (resolução definitiva de cor)
const STAR_FILL_COLOR = '#ffc107'; 
const STAR_STROKE_COLOR = '#f0f0f0'; 

// Ícone SVG de Estrela para Rating
const StarIcon = ({ filled, size = '24' }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill={filled ? STAR_FILL_COLOR : "none"} 
        stroke={filled ? STAR_FILL_COLOR : STAR_STROKE_COLOR} 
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
        stars.push(<StarIcon key={i} filled={i <= numRating} size="28" />);
    }
    return stars;
};

// Ícone SVG para Formato (Livro vs E-book) (Mantido)
const FormatIcon = ({ format }) => {
    const isEbook = format && (format.toLowerCase() === 'digital' || format.toLowerCase() === 'ebook');
    
    const svgPath = isEbook
        ? "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM12 21h10a3 3 0 0 0-3-3H12z" 
        : "M4 19.5V8a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v11.5a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2zM12 19.5V8a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v11.5a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z";

    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        >
            <path d={svgPath}/>
        </svg>
    );
};


function BookDetail() {
    // Estados e Hooks
    const { id } = useParams(); 
    const { isAuthenticated, loading: authLoading, getToken } = useAuth();
    
    const [book, setBook] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isRead, setIsRead] = useState(false); 


    // Função combinada para buscar dados (livro, reviews, status de leitura)
    const fetchBookData = async () => { 
        setLoading(true);
        try {
            const bookData = await getBookById(id);
            setBook(bookData); 

            const reviewData = await getReviewsByBookId(id);
            setReviews(reviewData); 
            
            if (isAuthenticated && bookData && (bookData._id || bookData.id)) {
                 const status = await checkReadStatus(bookData._id || bookData.id, getToken());
                 setIsRead(status);
            }

        } catch (error) {
            console.error("Falha ao buscar dados do livro/reviews:", error);
            setBook(null);
        } finally {
            setLoading(false);
        }
    };

    // Efeito para buscar os dados na montagem
    useEffect(() => {
        if (!authLoading) {
            fetchBookData();
        }
    }, [id, authLoading, isAuthenticated]);

    // Função para lidar com a submissão do formulário de review
    const handleReviewSubmit = async (reviewData) => {
        try {
            const token = getToken(); 
            if (!token) {
                console.error("Erro: Token de autenticação ausente.");
                return;
            }

            reviewData.bookId = book._id || book.id;

            const newReview = await createReview(reviewData, token);
            console.log(`Avaliação enviada com sucesso! Nota: ${newReview.rating}`);
            setReviews(prev => [newReview, ...prev]); 

        } catch (error) {
            console.error("Falha ao enviar avaliação:", error);
        }
    };
    
    // Lógica para alternar o estado de leitura
    const handleToggleRead = async () => {
        if (!isAuthenticated) {
            console.warn("Você deve estar logado para marcar um livro.");
            return;
        }
        
        const newStatus = !isRead;
        setIsRead(newStatus); 

        try {
            const bookId = book._id || book.id;
            const token = getToken();
            
            await toggleReadStatus(bookId, token, newStatus);

        } catch (error) {
            console.error("Falha ao salvar status de leitura:", error);
            setIsRead(!newStatus); 
        }
    };
    
    if (loading || authLoading) {
        return <div className="loading-state">A carregar detalhes do livro...</div>;
    }

    if (!book) {
        return <div className="error-state">Livro não encontrado!</div>;
    }
    
    // Dados para o layout
    const coverUrl = book.coverUrl || 'https://placehold.co/300x450/3d3d3d/f0f0f0?text=CAPA';
    const displayRating = book.averageRating || book.rating || 0;
    
    // Metadados
    const bookFormat = book.medium || 'Impresso'; 
    const publisherDetails = book.publisherDetails || 'Informação de publicação não disponível';
    const isbn = book.isbn || 'N/A';
    const language = book.language || 'N/A';


    return (
        <div className="book-detail-page">
            
            {/* SEÇÃO PRINCIPAL DE DETALHES (DUAS COLUNAS) */}
            <div className="book-detail-grid">
                
                {/* COLUNA 1: Capa e Botões de Ação */}
                <div className="cover-column">
                    <img 
                        src={coverUrl} 
                        alt={`Capa do livro ${book.title}`} 
                        className="detail-cover-image"
                    />
                    {/* Botões de Ação */}
                    <div className="action-buttons">
                        <button 
                            className={`btn-read ${isRead ? 'read' : ''}`}
                            onClick={handleToggleRead}
                            disabled={!isAuthenticated}
                        >
                            {isRead ? '✓ Lido' : 'Marcar como Lido'}
                        </button>
                        <FavoriteButton bookId={book._id || book.id} />
                    </div>
                </div>

                {/* COLUNA 2: Informações e Sinopse */}
                <div className="info-column">
                    <h1 className="book-title-detail">{book.title}</h1>
                    <h2 className="book-author-detail">por <span className="author-name">{book.author}</span></h2>

                    {/* Avaliação em Destaque */}
                    <div className="rating-section">
                        <div className="rating-stars-large">
                            {renderRatingStars(displayRating)}
                        </div>
                        <p className="rating-text">
                            Nota Média: {displayRating.toFixed(1)} / 5
                        </p>
                    </div>
                    
                    {/* INFORMAÇÃO DE FORMATO */}
                    <div className="format-info-section">
                        <FormatIcon format={bookFormat} />
                        <p>{bookFormat}</p>
                    </div>


                    {/* Sinopse / Descrição */}
                    <div className="description-section">
                        <h3>Sinopse:</h3>
                        <p>{book.description || "Nenhuma descrição disponível para este livro."}</p>
                    </div>

                    {/* METADADOS DETALHADOS (Publicação, ISBN, Idioma) */}
                    <div className="metadata-section">
                        <h3>Detalhes Técnicos:</h3>
                        {/* Publicação */}
                        <p><strong>Publicação:</strong> <span className="metadata-tag">{publisherDetails}</span></p>
                        
                        {/* ISBN */}
                        <p><strong>ISBN:</strong> <span className="metadata-tag">{isbn}</span></p>
                        
                        {/* Idioma */}
                        <p><strong>Idioma:</strong> <span className="metadata-tag">{language}</span></p>

                        <p><strong>Páginas:</strong> {book.pages || 'N/A'}</p>
                        <p><strong>Categoria:</strong> <span className="metadata-tag">{book.category || 'Não Classificado'}</span></p>
                    </div>
                </div>
            </div>

            {/* SEÇÃO DE REVIEWS */}
            <div className="reviews-section">
                <h2>Avaliações dos Usuários ({reviews.length})</h2> 
                
                {/* Formulário de Review */}
                <div className="review-form-container">
                    {isAuthenticated ? (
                        <>
                            <p className="review-prompt">Dê a sua nota!</p>
                            <ReviewForm 
                                bookId={book._id || book.id} 
                                onSubmit={handleReviewSubmit}
                            />
                        </>
                    ) : (
                        <div className="login-prompt">
                            <p>Você precisa <Link to="/login">entrar</Link> para deixar uma avaliação.</p>
                        </div>
                    )}
                </div>

                {/* LISTAGEM DAS AVALIAÇÕES */}
                <div className="reviews-list">
                    {reviews.length === 0 ? (
                        <p>Ainda não há avaliações. Seja o primeiro a escrever uma!</p>
                    ) : (
                        reviews.map(review => (
                            <ReviewItem key={review.id || review._id} review={review} />
                        ))
                    )}
                </div>
                
            </div>
        </div>
    );
}

export default BookDetail;