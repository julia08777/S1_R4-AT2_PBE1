app.get("/eventos", (req, res) => {
  try {
    const data = fs.readFileSync("eventos.json", "utf-8")
    const eventos = JSON.parse(data);

    const { data: filtroData } = req.query
    let resultado = eventos;

    if (filtroData) {
      resultado = eventos.filter((e) => e.data === filtroData)
    }

    res.status(200).json(resultado)
  } catch (err) {
    console.error("Erro ao ler eventos.json:", err.message)
    res.status(500).json({ erro: "Erro interno ao acessar os eventos" })
  }
})

