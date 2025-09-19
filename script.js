function exibirBoasVindas() {

    console.log("Bem-vindo ao módulo de JavaScript!");
}

exibirBoasVindas();
exibirBoasVindas();

////////////////////////////////////////////////////////

function saudarUsuario(nome) {

    console.log("Olá, " + nome + "!");
}

saudarUsuario("Bruno");
saudarUsuario("Pedro");
saudarUsuario("Eduardo");

////////////////////////////////////////////////////////

function somar(a, b) {

    console.log("Soma: " + (a + b));
}


function multiplicar(a, b) {

    console.log("Multiplicação: " + (a * b));
}


function realizarOperacao(a, b, operacao) {

    operacao(a, b); 
}

realizarOperacao(5, 3, somar);
realizarOperacao(5, 3, multiplicar);

/////////////////////////////////////////////////////////

function multiplicarTodos(...numeros) {
    let resultado = 1;

    for (const numero of numeros) {
        resultado *= numero;
    }

    return resultado;
}

const resultado1 = multiplicarTodos(2, 8, 12);
console.log("Resultado 1:", resultado1); 

/////////////////////////////////////////////////////////

const number = [1, 2, 3, 4, 5];


const somaTotal = number.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);
const produtoTotal = number.reduce((acumulador, valorAtual) => acumulador * valorAtual, 1);

console.log("Soma total:", somaTotal);     
console.log("Produto total:", produtoTotal); 

