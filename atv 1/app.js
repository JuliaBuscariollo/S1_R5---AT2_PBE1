const express = require('express');
const app = express();
const PORT = 8081;
const fs = require(`fs`);


app.use(express.json());


app.post(`/usuario/novo`, (req, res) => {
    try {
        console.log(req.body)
        const { login: { nome, email, senha } } = req.body

        if (!fs.existsSync("./usuarios.json")) { // ve se o arquivo existe
            fs.writeFileSync("./usuarios.json", "[]") //cria o arquivo se nao existir 
        }

        const usuarios = fs.readFileSync("./usuarios.json", "utf-8") //leitura de dados do arquivo 

        const usuariosJson = JSON.parse(usuarios)// pegando o json e tranforma em java script


        if (nome.length < 3) { // nome não pode ter menos de 3 caracteres e senha não pode ter menos que 4 

            return res.status(400).json({ message: "Quantidade de caracteres invalidos, o nome precia conter no minimo 3 caracteres" })
        }
        if (senha.length < 4) {

            return res.status(400).json({ message: "Quantidade de caracteres invalidos, a senha precia conter no minimo 4 caracteres" })
        }
        if (!email.includes("@")) {// verifica se o @ esta incluso

            return res.status(400).json({ message: "O email deve conter @" })

        }

        const usuarioNovo = {
            nome: nome,
            email: email,
            senha: senha

        }

        usuariosJson.push(usuarioNovo)

        fs.writeFile(`usuarios.json`, JSON.stringify(usuariosJson, null, 4), (err) => { //le o arquivo e puxa a estrutura e transforma em json
            // null não usar replace, não fazer nenhuma função filtra propriedade 
            // 4 são espaçamentos tipo tab

            if (err) throw err;
            console.log(`O arquivo foi criado!`);

        });

        console.log(`Usuario criado com sucesso!`);
        res.status(201).json({ message: `Usuario criado com sucesso!` })// retorna sucesso se a criação do usuario for realizada
    } catch (error) {
        console.error(`Error:`, error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`)
})