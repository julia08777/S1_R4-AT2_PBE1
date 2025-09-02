const express = require("express")
const fs = require("fs")
const app = express()
const PORT = 8081

// rota de livros
app.get("/livros", (req, res) => {
  try {
    const data = fs.readFileSync("livros.json", "utf-8")
    const livros = JSON.parse(data)

    const { titulo, autor, ano } = req.query
    let resultado = livros

    if (titulo) {
      const filtroTitulo = titulo.toLowerCase()
      resultado = resultado.filter((l) =>
        l.titulo.toLowerCase().includes(filtroTitulo)
      )
    }

    if (autor) {
      const filtroAutor = autor.toLowerCase()
      resultado = resultado.filter((l) =>
        l.autor.toLowerCase().includes(filtroAutor)
      )
    }

    if (ano) {
      const anoNum = parseInt(ano, 10)
      if (!isNaN(anoNum)) {
        resultado = resultado.filter((l) => l.ano >= anoNum)
      }
    }

    res.status(200).json(resultado)
  } catch (err) {
    console.error("Erro ao ler livros.json:", err.message)
    res.status(500).json({ erro: "Erro interno ao acessar os livros" })
  }
})

app.listen(PORT, () => {
  console.log(Servidor rodando em http://localhost:${PORT})
})
