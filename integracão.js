const fs = require('fs');

// Lendo clientes do arquivo
const clientes = fs.readFileSync('clientes.txt', 'utf-8');
console.log("Lista de Clientes:\n" + clientes);

// Calculando salários
const salarioDia = 31.25;
const dias = 30;
const salarioBruto = salarioDia * dias;

const fgts = salarioBruto * 0.09;
const almoco = salarioBruto * 0.02;
const salarioLiquido = salarioBruto - fgts - almoco;

const resultados = `
=== Clientes ===
${clientes}

=== Cálculos de Funcionários ===
Salário bruto (30 dias): R$ ${salarioBruto.toFixed(2)}
Desconto FGTS (9%): R$ ${fgts.toFixed(2)}
Desconto Almoço (2%): R$ ${almoco.toFixed(2)}
Salário líquido: R$ ${salarioLiquido.toFixed(2)}
`;

// Imprimindo no console
console.log(resultados);

// Salvando em arquivo
fs.writeFileSync('relatorio.txt', resultados);
console.log('Arquivo relatorio.txt criado com todos os resultados.');
