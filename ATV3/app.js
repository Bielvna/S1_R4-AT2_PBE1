const express = require(`express`);
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/eventos", (req, res) => {
    try {

        const { dataEventos } = req.query;

        const data = fs.readFileSync(`./eventos.json`, `utf-8`);

        let eventos = JSON.parse(data);
        // Filtra os eventos pela data
        if (dataEventos) {
            eventos = eventos.filter(evento => evento.data.includes(dataEventos)
            );
        }

        res.status(200).json(eventos);

    } catch (error) {
        console.error("Erro ao ler o arquivo json!", error);
        res.status(500).send("Erro interno no servidor!");
    }
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});