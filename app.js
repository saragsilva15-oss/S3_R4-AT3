const express = require("express");
const app = express();
const PORT = 8081;


app.get('/soma/:numUm/:numDois', (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const a = parseFloat(numUm);
        const b = parseFloat(numDois);

        if (isNaN(a) || isNaN(b)) {
            return res.status(400).send('Parâmetros inválidos. Use números.');
        }
        const resultado = a + b;
        res.send(`Resultado da soma: ${resultado}`);
    } catch (error) {
        console.error(`Erro ao processar ${error}`);
    }
});





app.get('/subtracao/:numUm/:numDois', (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const a = parseFloat(numUm);
        const b = parseFloat(numDois);

        if (isNaN(a) || isNaN(b)) {
            return res.status(400).send('Parâmetros inválidos. Use números.');
        }
        const resultado = a - b;
        return res.send(`Resultado da subtração: ${resultado}`);
    } catch (error) {
        console.error(`Erro ao processar ${error}`);
    }
});





app.get('/multiplicacao/:numUm/:numDois', (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const a = parseFloat(numUm);
        const b = parseFloat(numDois);
        const resultado = a * b;
        if (isNaN(a) || isNaN(b)) {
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
        const a = parseFloat(numUm);
        const b = parseFloat(numDois);
        if (isNaN(a) || isNaN(b)) {
            return res.status(400).send(`Parametros invalidos`);
        } res.send(`resultado da multiplicação é ${resultado}`);
    }catch (error) {
        console.error(`Error ao processar ${error}`);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor ouvindo na porta ${PORT}`);
});
