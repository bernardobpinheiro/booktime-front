// src/pages/Auth/Login.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AuthForm.css'; // Importa o estilo

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { login, isAuthenticated } = useAuth(); 
    const navigate = useNavigate();

    // Se o usuário já estiver logado, redireciona para a Home
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        if (!email || !password) {
            setError('Por favor, preencha todos os campos.');
            setIsSubmitting(false);
            return;
        }

        try {
            await login(email, password); 
        } catch (err) {
            console.error(err);
            // ⬅️ Lógica de erro para o Login
            setError(err.message || 'Ocorreu um erro ao tentar logar.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="auth-container">
            <h1>Entrar no Booktime</h1>
            
            <form onSubmit={handleSubmit}>
                
                {/* Mensagem de Erro: Aparece se o estado 'error' não for vazio */}
                {error && <p className="error-message">{error}</p>}

                {/* Campo Email */}
                <div className="auth-form-group">
                    <label htmlFor="email">E-mail</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        placeholder="user@example.com"
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isSubmitting}
                        required
                    />
                </div>

                {/* Campo Senha */}
                <div className="auth-form-group">
                    <label htmlFor="password">Senha</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        placeholder="••••••"
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isSubmitting}
                        required
                    />
                </div>

                {/* Botão de Submissão */}
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Entrando...' : 'Entrar'}
                </button>
            </form>

            <div className="auth-switch">
                Ainda não tem conta? <Link to="/register">Crie uma agora!</Link>
            </div>
        </div>
    );
}

export default Login;