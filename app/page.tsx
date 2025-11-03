"use client"
import { useState } from "react"
import "./globals.css"

export default function Home() {
  const [query, setQuery] = useState("")
  const [books, setBooks] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const searchBooks = async () => {
    if (!query.trim()) return
    setLoading(true)
    setBooks([])

    try {
      const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`)
      const data = await res.json()
      setBooks(data.items || [])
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
          placeholder="Digite o nome do livro..."
        />
        <button onClick={searchBooks}>Buscar</button>
      </div>

      {loading && <p>Carregando...</p>}

      <div className="book-list">
        {books.map(book => {
          const info = book.volumeInfo
          return (
            <div key={book.id} className="book-card">
              {info.imageLinks?.thumbnail && (
                <img src={info.imageLinks.thumbnail} alt={info.title} />
              )}
              <h3>{info.title}</h3>
              <p>{info.authors?.join(", ")}</p>
              {info.infoLink && (
                <a href={info.infoLink} target="_blank" rel="noopener noreferrer">
                  Ver mais
                </a>
              )}
            </div>
          )
        })}
      </div>
    </main>
  )
}
