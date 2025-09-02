const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/produtos/:pagina", (req, res) => {
    try {
        const { pagina } = req.params;

        const data = fs.readFileSync("./produtos.json", "utf-8");

        let produtos = JSON.parse(data);
        //Recorta partes do json
        const pagina1 = produtos.slice(0, 10);

        const pagina2 = produtos.slice(10, 20);

        const pagina3 = produtos.slice(20);

        if (pagina == 1) {
            return res.status(200).json(pagina1)
        }
        if (pagina == 2) {
            return res.status(200).json(pagina2)
        }
        if (pagina == 3) {
            return res.status(200).json(pagina3)
        }
        res.status(200).json(livros);
    } catch (error) {
        console.error("erro capiturado", error);
        res.status(500).send("erro interno no servidor")
    }
})

app.listen(PORT, () => {
    console.log(`Servidor está rodando em HTTP:localhost:${PORT}`);
})