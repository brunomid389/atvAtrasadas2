const fs = require('fs');

const salarioDia = 31.25;
const dias = 30;
const salarioBruto = salarioDia * dias;

const fgts = salarioBruto * 0.09;
const almoco = salarioBruto * 0.02;
const salarioLiquido = salarioBruto - fgts - almoco;

const resultado = `
Salário bruto (30 dias): R$ ${salarioBruto.toFixed(2)}
Desconto FGTS (9%): R$ ${fgts.toFixed(2)}
Desconto Almoço (2%): R$ ${almoco.toFixed(2)}
Salário líquido: R$ ${salarioLiquido.toFixed(2)}
`;

console.log(resultado);

fs.writeFileSync('resultado.txt', resultado);
console.log('Arquivo resultado.txt criado com os cálculos.');
