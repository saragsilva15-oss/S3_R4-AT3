const express = require("express");
const app = express();
const PORT = 8081;

app.get(`/calculadora/`, (req, res) => {
    try {
        const { operacao, numUm, numDois } = req.query
        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send(`parametros invalidos, use numeros`);
        }

        const numUmInt = parseFloat(numUm);
        const numDoisInt = parseFloat(numDois);

        switch (operacao) {
            case 'soma':
                resultado = numUmInt + numDoisInt;
                break;
            case 'subtracao':
                resultado = numUmInt - numDoisInt;
                break;
            case 'multiplicacao':
                resultado = numUmInt * numDoisInt;
                break;
            case 'divisao':
                resultado = numUmInt / numDoisInt;
            default:
                
                break;
        }

        res.status(200).send(`Resultado: ${resultado}`);
    } catch (error) {
        console.error("erro no servidor:",error);
        res.status(500).send(`Erro interno no servidor`);
    }
})

app.listen(PORT, () => {
    console.log(`servidor está ouvindo a porta ${PORT}`);
})