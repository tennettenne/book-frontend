import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [book, setBook] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://studious-doodle-4jw4xxxj57g9c6jq-5000.app.github.dev/books");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        setBook(result.books);
      } catch (err) {
        console.log(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">📚 Anime Ebook Store</h1>
        <p className="app-subtitle">Discover Your Next Favorite Anime Story</p>
      </header>

      {loading ? (
        <div className="loading">Loading books...</div>
      ) : (
        <div className="books-grid">
          {book.map((b, index) => (
            <div key={index} className="book-card">
              <div className="book-image-container">
                <img src={b.image_url} alt={b.title} className="book-image" />
              </div>
              <div className="book-content">
                <h3 className="book-title">{b.title}</h3>
                <p className="book-author">by {b.author}</p>
                <div className="book-footer">
                  <span className="book-price">${b.price}</span>
                  <button className="buy-btn">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
