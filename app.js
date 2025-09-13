const express = require("express");
const app = express();
const PORT = 8081;


app.get('/soma/:numUm/:numDois', (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const numUmInt = parseFloat(numUm);
        const numDoisInt= parseFloat(numDois);

        if (isNaN(numUmInt) || isNaN(numDoisInt)) {
            return res.status(400).send('Parâmetros inválidos. Use números.');
        }
        const resultado = numUmInt + numDoisInt;
        res.send(`Resultado da soma: ${resultado}`);
    } catch (error) {
        console.error(`Erro ao processar ${error}`);
    }
});





app.get('/subtracao/:numUm/:numDois', (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const numUmInt = parseFloat(numUm);
        const numDoisInt= parseFloat(numDois);

        if (isNaN(numUmInt) || isNaN(numDoisInt)) {
            return res.status(400).send('Parâmetros inválidos. Use números.');
        }
        const resultado = numUmInt- numDoisInt;
        return res.send(`Resultado da subtração: ${resultado}`);
    } catch (error) {
        console.error(`Erro ao processar ${error}`);
    }
});





app.get('/multiplicacao/:numUm/:numDois', (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const numUmInt = parseFloat(numUm);
        const numDoisInt = parseFloat(numDois);
        const resultado = numUmInt * numDoisInt;
        if (isNaN(numUmInt) || isNaN(numDoisInt)) {
            return res.send(400)(`Parametros invalidos`);
        }
        res.send(`resultado da multiplicação é ${resultado}`);
    } catch (error) {
        console.error(`Erro ao processar ${error}`);
    }
});



app.get('/divisao/:numUm/:numDois', (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const  numUmInt= parseFloat(numUm);
        const numDoisInt = parseFloat(numDois);
        if (isNaN(numUmInt) || isNaN(numDoisInt)) {
            return res.status(400).send(`Parametros invalidos`);
        } res.send(`resultado da multiplicação é ${resultado}`);
    }catch (error) {
        console.error(`Error ao processar ${error}`);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor ouvindo na porta ${PORT}`);
});
