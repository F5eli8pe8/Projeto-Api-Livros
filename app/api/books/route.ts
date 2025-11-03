import { NextResponse } from "next/server"

// Esta função será chamada quando o frontend fizer uma requisição GET para /api/books?q=alguma-coisa
export async function GET(request: Request) {
  //Aqui extraímos o parâmetro de busca 'q' da URL
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")

  if (!query) {
    return NextResponse.json({ error: "Parâmetro 'q' é obrigatório" }, { status: 400 })
  }

  try {
    // Montamos a URL da API do Google Books

    const apiUrl = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
    const res = await fetch(apiUrl)
    const data = await res.json()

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
