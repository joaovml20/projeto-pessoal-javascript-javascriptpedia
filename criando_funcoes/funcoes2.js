// uma outra maneira de declarar funções é com o método de Expressão de funções(function express)
// ela é semelhante ao function declaration, porem é associada a uma variável e não sofre
// hoisting, também não é mais necessário um nome para chamá-la já que ela vai assumir
// o nome da variável assim sendo apenas necessário passar como valor a variável o seguinte:
// a palavra-chave function e parênteses(com os parâmetros que ela irá trabalhar dentro dela se tiver)
// e o bloco de comandos, exemplo abaixo:
const somar = function(a, b) {
    return a + b;
};

console.log(somar(2, 3));
// a variável somar que está associado a uma função, ira receber os valores 2 e 3
// que corresponderam a e b respetivamente e ira fazer o tratamento dentro do bloco de comandos
// que nesse caso, é soma os dois valores e retorna ao programar, que por fim
// console.log ira receber esse retorno e ira imprimir