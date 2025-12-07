// src/context/AuthContext.jsx

import React, { createContext, useContext, useState, useEffect } from 'react';
import { AUTH_API_URL } from '../config/api';

const TOKEN_KEY = 'authToken';

// Criamos o contexto
const AuthContext = createContext();

// Hook personalizado
export const useAuth = () => useContext(AuthContext);

// Provedor
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Manter sessão ao recarregar página
    useEffect(() => {
        const checkUser = async () => {
            const token = localStorage.getItem(TOKEN_KEY);

            if (token) {
                // Em um projeto real, você faria uma chamada para /me ou /validate-token
                const mockUser = { id: 1 }; 
                setUser(mockUser);
            }

            setLoading(false);
        };

        checkUser();
    }, []);

    // LOGIN
    const login = async (email, password) => {
        setLoading(true);
        try {
            const response = await fetch(`${AUTH_API_URL}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            // *** TRATAMENTO DE RESPOSTA DO LOGIN ***
            let data;
            try {
                data = await response.json();
            } catch (e) {
                // Caso o backend retorne erro sem JSON (ex: HTML/Texto Puro)
                const textError = await response.text();
                data = { message: textError || response.statusText || "Erro desconhecido ao tentar Login." };
            }

            if (!response.ok) {
                // Tenta extrair a mensagem de erro da API.
                const backendMessage = data.message || data.error || data.msg;
                throw new Error(backendMessage || "Login falhou.");
            }

            localStorage.setItem(TOKEN_KEY, data.token);

            const loggedInUser = {
                id: data.userId,
                username: data.username || email.split("@")[0],
                email,
            };

            setUser(loggedInUser);
            setLoading(false);
            return true;

        } catch (error) {
            setLoading(false);
            throw error; // CRUCIAL: Relança o erro para o componente capturar
        }
    };

    // REGISTER
    const register = async (username, email, password) => {
        setLoading(true);

        try {
            const response = await fetch(`${AUTH_API_URL}/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, email, password }),
            });

            // *** TRATAMENTO DE RESPOSTA DO REGISTER (MESMA LÓGICA DO LOGIN) ***
            let data;
            try {
                data = await response.json();
            } catch (e) {
                // Caso o backend retorne erro sem JSON
                const textError = await response.text();
                data = { message: textError || response.statusText || "Erro desconhecido ao tentar Registrar." };
            }

            if (!response.ok) {
                // Tenta extrair a mensagem de erro da API. Aqui é onde "Email já em uso" deve ser capturado.
                const backendMessage = data.message || data.error || data.msg;
                throw new Error(backendMessage || "Falha ao registrar. Verifique os dados.");
            }

            // Sucesso
            localStorage.setItem(TOKEN_KEY, data.token);

            const registeredUser = {
                id: data.userId,
                username: data.username || username,
                email,
            };

            setUser(registeredUser);
            setLoading(false);
            return true;

        } catch (error) {
            setLoading(false);
            // CRUCIAL: O erro lançado no bloco 'if (!response.ok)' é relançado aqui,
            // permitindo que o componente Register.jsx o capture e exiba.
            throw error; 
        }
    };

    const logout = () => {
        localStorage.removeItem(TOKEN_KEY);
        setUser(null);
        console.log("Usuário deslogado.");
    };

    const contextValue = {
        user,
        isAuthenticated: !!user,
        loading,
        login,
        logout,
        register,
        getToken: () => localStorage.getItem(TOKEN_KEY),
    };

    if (loading) {
        return (
            <div style={{ textAlign: "center", padding: "50px", color: "white" }}>
                Carregando autenticação...
            </div>
        );
    }

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};