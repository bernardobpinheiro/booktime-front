// src/pages/Home/Home.jsx (ATUALIZADO PARA IMAGEM LOCAL)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import BookCard from '../../components/BookCard/BookCard'; 
import './Home.css'; 
import { getBooks } from '../../services/bookService'; 
import { useAuth } from '../../context/AuthContext'; 

// ⬅️ NOVO: Importamos a imagem localmente (o bundler gera a URL)
import heroBackground from '../../assets/biblioteca.png'; // AJUSTE O CAMINHO E NOME DO ARQUIVO SE NECESSÁRIO!

function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { isAuthenticated, loading: authLoading } = useAuth();

  useEffect(() => {
    // Não faça nada se a autenticação ainda estiver carregando
    if (authLoading) {
        setLoading(true);
        return; 
    }
    
    const fetchBooks = async () => {
      setLoading(true); 
      try {
        const bookList = await getBooks(); 
        setBooks(bookList);
      } catch (error) {
         console.error("Falha ao carregar livros, pode ser problema na API.", error);
      } finally {
        setLoading(false); // Garante que o loading seja sempre desligado
      }
    };
    
    fetchBooks();
    // Adiciona 'authLoading' como dependência
  }, [authLoading]); 

  // Lógica de Redirecionamento
  const handleCtaClick = () => {
    if (!isAuthenticated) {
      navigate('/register');
    } else {
      console.log("Usuário já logado.");
    }
  };

  // Verifica o estado combinado (loading dos dados OU loading da autenticação)
  if (loading || authLoading) {
    return <div style={{ color: 'white', textAlign: 'center', padding: '50px' }}>Carregando dados da biblioteca...</div>;
  }
  
  // LÓGICA DE ORDENAÇÃO: Ordena os livros por avaliação (maior para o menor)
  const sortedBooks = books.slice().sort((a, b) => {
    const ratingA = a.rating || 0; 
    const ratingB = b.rating || 0;
    return ratingB - ratingA; 
  });

  return (
    <div className="home-page">
      
      {/* ⬅️ NOVO: PASSAMOS A URL DA IMAGEM IMPORTADA COMO VARIÁVEL DE ESTILO INLINE */}
      <div 
        className="hero-banner"
        style={{ backgroundImage: `url(${heroBackground})` }} // ⬅️ A CHAVE É PASSAR A URL AQUI
      >
        <div className="hero-content">
          
          <h1>Explore mundos. Descubra sua próxima leitura. Compartilhe sua paixão.</h1>
          <p>
            O Book Reader é a rede social para amantes de livros. Registre o que você leu, acompanhe
            seus amigos e encontre as melhores críticas.
          </p>
          
          <button 
            className="hero-cta-button"
            onClick={handleCtaClick}
          >
            Comece a ler — é grátis!
          </button>
          
        </div>
      </div>
      
      {/* SEÇÃO PRINCIPAL DE CONTEÚDO */}
      <h2 className="content-title">⭐ Mais Bem Avaliados</h2>

      {/* MENSAGEM SE A LISTA ESTIVER VAZIA */}
      {books.length === 0 && (
          <p style={{ textAlign: 'center', padding: '30px', color: '#ccc' }}>
              Nenhum livro encontrado. Verifique se o seu Backend está rodando e se possui dados (ou mocks).
          </p>
      )}

      {/* LISTA DE CARDS: Usa a lista ORDENADA (sortedBooks) */}
      {books.length > 0 && (
        <div className="book-card-list"> 
          {sortedBooks.map(book => (
            <BookCard 
              key={book.id || book._id} 
              book={book} 
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;