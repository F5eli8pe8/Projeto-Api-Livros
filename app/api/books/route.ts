import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")

  if (!query) {
    return NextResponse.json({ error: "Parâmetro 'q' é obrigatório" }, { status: 400 })
  }

  try {
    const apiKey = process.env.GOOGLE_BOOKS_API_KEY
    const apiUrl = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&key=${apiKey}`
    const res = await fetch(apiUrl)
    const data = await res.json()

    // Log para debug
    console.log("Status Google:", res.status)
    console.log("Total itens:", data.totalItems)

    const books = (data.items || []).map((item: any) => ({
      id: item.id,
      title: item.volumeInfo.title,
      authors: item.volumeInfo.authors,
      thumbnail: item.volumeInfo.imageLinks?.thumbnail,
      infoLink: item.volumeInfo.infoLink,
    }))

    return NextResponse.json({ books })
  } catch (error) {
    console.error("Erro ao buscar livros:", error)
    return NextResponse.json({ error: "Erro ao buscar livros" }, { status: 500 })
  }
}