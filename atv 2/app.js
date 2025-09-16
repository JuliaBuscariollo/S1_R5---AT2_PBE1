
const express = require('express');
const app = express();
const PORT = 8081;


app.use(express.json());


app.post(`/boletim`, (req, res) => {
    try {
        const { boletim: { nome, notas} } = req.body

        if (notas.length <= 0) { // verifica se todos os valores são numericos
            res.status(400).json({ errorMessage: "O espaço deve conter algum valor" });
        }

        let soma = 0;

        notas.forEach(nota => {
            soma += nota
        });

        let media = soma / notas.length;

        // media é maior ou igual a seis? se sim aprovado : reprovado
        let situacao = media >= 6 ? "Aprovado" : "Reprovado";
        // : é igual a se não

        const resposta = {
            nome : nome,
            media : media,
            situacao : situacao
        }
       
        console.log(`${resposta}`);
        res.status(201).json(resposta)// retorna sucesso se a criação do usuario for realizada
    } catch (error) {
        console.error(`Error:`, error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`)
})