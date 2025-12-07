// src/pages/Auth/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AuthForm.css';

function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        if (!username || !email || !password) {
            setError('Por favor, preencha todos os campos.');
            setIsSubmitting(false);
            return;
        }

        try {
            await register(username, email, password);
            navigate('/');
        } catch (err) {
            console.error("Erro capturado no Front-end:", err.message);
            setError(err.message || 'Erro inesperado.');
        }

        setIsSubmitting(false);
    };

    return (
        <div className="auth-container">
            <h1>Criar Conta no Booktime</h1>

            <form onSubmit={handleSubmit}>

                <div style={{ minHeight: '24px' }}>
                    {error && <p className="error-message">{error}</p>}
                </div>

                <div className="auth-form-group">
                    <label htmlFor="username">Nome de Usuário</label>
                    <input
                        id="username"
                        type="text"
                        value={username}
                        placeholder="Ex: Maria Leitora"
                        onChange={(e) => setUsername(e.target.value)}
                        disabled={isSubmitting}
                        required
                    />
                </div>

                <div className="auth-form-group">
                    <label htmlFor="email">E-mail</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        placeholder="seu.email@exemplo.com"
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isSubmitting}
                        required
                    />
                </div>

                <div className="auth-form-group">
                    <label htmlFor="password">Senha</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        placeholder="Mínimo 6 caracteres"
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isSubmitting}
                        required
                    />
                </div>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Registrando...' : 'Registrar'}
                </button>
            </form>

            <div className="auth-switch">
                Já tem conta? <Link to="/login">Faça Login aqui!</Link>
            </div>
        </div>
    );
}

export default Register;
