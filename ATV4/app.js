const express = require(`express`);
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/livros", (req, res) => {
    try {

        const { tituloLivro } = req.query;

        const data = fs.readFileSync(`./livros.json`, `utf-8`);

        let livros = JSON.parse(data);
        // Filtra os livros pelo titulo
        if (tituloLivro) {
            livros = livros.filter(livro => livro.titulo.includes(tituloLivro)
            );
        }

        res.status(200).json(livros);

    } catch (error) {
        console.error("Erro ao ler o arquivo json!", error);
        res.status(500).send("Erro interno no servidor!");
    }
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});