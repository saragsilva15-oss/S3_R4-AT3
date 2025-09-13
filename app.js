const express = require("express");
const app = express();
const PORT = 3000;
app.get(`/operacao/:tipo`, (req, res) => {
    try {
        const { tipo } = req.params;
        const { numUm, numDois } = req.query;
        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send(`Parametros invalidos`);
        }
        const numUmInt = parseFloat(numUm);
        const numDoisInt = parseFloat(numDois);
        switch (tipo) {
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
                break;
            default:
                return res.status(400).send(`Parametros invalidos utileze aplicaçoes aritmeticas`);
        }

        res.status(200).send(`Resultado: ${resultado}`);
    } catch (error) {
        console.log(`Erro ao processar `, error);
        res.status(400).send(`Erro ao processar dados`);

    }
});

app.listen(PORT, () => {
    console.log(`Ouvindo na porta ${PORT}`);
});
