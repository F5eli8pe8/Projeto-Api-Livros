"use client"
import { useState } from "react"

export default function Home() {
  const [query, setQuery] = useState("")
  const [books, setBooks] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const searchBooks = async () => {
    if (!query.trim()) return
    setLoading(true)
    setBooks([])

    try {
      const res = await fetch(`/api/books?q=${encodeURIComponent(query)}`)
      const data = await res.json()
      setBooks(data.books || [])
    } catch (error) {
      console.error("Erro ao buscar livros:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container">
      <h1>Buscador de Livros 📚</h1>

      <div className="input-group">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === "Enter" && searchBooks()}
          placeholder="Digite o nome do livro..."
        />
        <button onClick={searchBooks}>Buscar</button>
      </div>

      {loading && <p>Carregando...</p>}

      <div className="book-list">
        {books.map(book => (
          <div key={book.id} className="book-card">
            {book.thumbnail && (
              <img src={book.thumbnail} alt={book.title} />
            )}
            <h3>{book.title}</h3>
            <p>{book.authors?.join(", ")}</p>
            {book.infoLink && (
              <a href={book.infoLink} target="_blank" rel="noopener noreferrer">
                Ver mais
              </a>
            )}
          </div>
        ))}
      </div>
    </main>
  )
}