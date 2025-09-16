const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post(`/soma`, (req, res) => {
  try {
    const {
      soma: { numeros },
    } = req.body;


    const soma = numeros.reduce((accumulator, currentValue) => { //quando o valor for numerico sera encaminhado para "return accumulator + currentValue"
        
        if (isNaN(currentValue)){ // se o valor for string retorna para o acumulador
            return accumulator
        }
        return accumulator + currentValue
    },0); // 0 é o primeiro valor

    res.status(200).json({ message: `O resultado da soma dos numero é ${soma}` });

  } catch (error) {
    console.error(`Error:`, error);
    res.status(500).json({ errorMessage: error });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em localhost:${PORT}`);
});
