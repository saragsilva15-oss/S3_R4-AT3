const express = require("express");
const app = express();
const PORT = 8080;

app.get(`/calculadora/`, (req, res) => {
    try {
        const { operacao, numUm, numDois } = req.query
        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send(`Parametros invalidos, use numeros`);
        }
        const numUmInt = parseFloat(numUm);
        const numDoisInt= parseFloat(numDois);
        
        switch (operacao) {
            case 'soma':
                resultado = numUmInt + numDoisInt;
                break;
            case 'subtracao':
                resultado = numUmInt - numDoisInt;
                break;
            case 'multiplicacao':
                resultado = numUmInt * numDois;
                break;
            case 'divisao':
                resultado = numUm / numDoisInt;
                break;
        }
        res.status(200).send(`Resultado ${resultado}`);

    } catch (error) {
        console.log(`Erro ao processo`,error);
        res.status(500).send(`erro interno no servidor`);
    }
});
app.listen(PORT, () => {
    console.log(`Servidor ouvindo na porta ${PORT}`);
});
