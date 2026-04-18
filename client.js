const readline = require('readline-sync');
const http = require('http');

const operacao = readline.question('Escolha a operacao (soma, subtracao, multiplicacao, divisao, potencia, resto): ');
const a = readline.questionFloat('Digite o primeiro numero: ');
const b = readline.questionFloat('Digite o segundo numero: ');

const options = {
    hostname: 'localhost',
    port: 3000,
    path: `/${operacao}?a=${a}&b=${b}`,
    method: 'GET'
};

const req = http.request(options, res => {
    let data = '';
    res.on('data', chunk => { data += chunk; });
    res.on('end', () => {
        console.log('Resposta do servidor:', data);
    });
});

req.on('error', error => { console.error(error); });
req.end();