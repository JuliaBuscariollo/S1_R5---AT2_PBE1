const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post(`/soma`, (req, res) => {
  try {
    const {
      soma: { numeros },
    } = req.body;

    numeros.forEach((numero) => {
      if (isNaN(numero)) {
        res.status(400).json({
          message: "Erro! não é possivel realizar a soma com uma string.",
        });
      }
    });

    const soma = numeros.reduce(
      (accumulator, currentValue) => accumulator + currentValue
    );
    res.status(200).json({ message: `O resultado da soma dos numero ${numeros} é ${soma}` });

  } catch (error) {
    console.error(`Error:`, error);
    res.status(500).json({ errorMessage: error });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em localhost:${PORT}`);
});
