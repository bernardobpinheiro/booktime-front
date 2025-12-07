// src/pages/LatestReviews/LatestReviews.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getLatestReviews } from '../../services/reviewService'; 
import LatestReviewItem from './LatestReviewItem'; 
import './LatestReviews.css'; 

function LatestReviews() {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const { loading: authLoading } = useAuth(); // Dependência de autenticação

    // Função para buscar as reviews mais recentes
    useEffect(() => {
        if (authLoading) {
            setLoading(true);
            return;
        }

        const fetchReviews = async () => {
            setLoading(true);
            try {
                // ⬅️ Busca as reviews populadas
                const reviewList = await getLatestReviews();
                setReviews(reviewList);
            } catch (error) {
                console.error("Falha ao carregar as avaliações recentes:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchReviews();
    }, [authLoading]);


    if (loading || authLoading) {
        return <div className="loading-state">Carregando as Últimas Avaliações...</div>;
    }

    return (
        <div className="latest-reviews-page">
            <h1 className="latest-reviews-title">📅 Últimas Avaliações</h1>

            {reviews.length === 0 && (
                <p className="empty-list-message">
                    Nenhuma avaliação recente encontrada.
                </p>
            )}

            {/* ⬅️ LISTA DE AVALIAÇÕES */}
            {reviews.length > 0 && (
                <div className="reviews-feed">
                    {reviews.map(review => (
                        <LatestReviewItem
                            key={review._id || review.id}
                            review={review}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default LatestReviews;