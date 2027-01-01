// funções nada mais são que partes de códigos que podem ser chamados atraves
// de seu nome em qualquer parte do programa(dependendo do seu escopo), eles são uteis
// para organizar melhor o código do programa, por exemplo
// uma função para executar uma conta numérica e outra para executar apenas mensagens
// assim tornando o programar mais organizado, separando o programar em partes como um quebra-cabeça
// uma maneira de criar uma função é com o método de declaração de função(function declaration)
// para isso, deve-se iniciar com a palavra-chave function seguido pelo nome da funcão
// que é personalizado mas é recomendável um nome que apresente o propósito da função
// apos o nome escolhido, deve-se abrir e fechar parênteses, se caso dejeta-se que a função
// trabalhe com valores vindo de fora, deve-se colocar esses valores dentro do parênteses
// e se for com mais de um valor, separe eles com virgula, por fim
// apos tudo isso, deve-se abrir e fechar chaves onde dentro das chaves
// é onde ira ficar os códigos que as funções iram executar ou retorna com a palavra-chave return
// lembrete que as variáveis entre parênteses nas funções e declaradas dentro das funções
// tem seus escopos apenas dentro da função, não sendo acessível fora dela, lembre-se também
// que esse método sofre hoisting, ou seja, ela pode ser chamada antes de ser definida no código
// alguns exemplos abaixo

function Apresentacao(){
    console.log('ola, bem-vindo ao programar')
}
// lembre-se que criar a função não a fará executar, para ela executar deve-se chamá-la
// com o seu nome e parênteses(se ela esperar valores vindo de fora, eles têm que esta dentro do parêntese)
Apresentacao()

let numero = 10
function Adicao(numeroParaSomar){
    console.log(numeroParaSomar + 10)
}
// Outro exemplo de função acima, a função está sendo chamada abaixo e sendo passado valores para ela
// onde esses valores são chamados de argumentos, que são passados para os parâmetros da função
// nessa caso, o argumento numero está sendo passado para o parâmetro numeroParaSomar, assim
// o parâmetro(numeroParaSomar) assume o valor do argumento(numero) para enfim a função
// trabalhar com ela dentro do seu bloco de comandos
Adicao(numero)

function multiplicacao(numero1,numero2){
    console.log(numero1 * numero2)
}
let numero1 = 2
let numero2 = 10
// outro exemplo de função, que recebe dois valores vindo de fora e que trabalhar com esses valores
// dentro das chaves da função(bloco de comandos da função), que nesse caso, é a função multiplicacao
multiplicacao(numero1,numero2)

// outro exemplo de função, dessa vez ela retorna um valor a uma variável
// lembre-se que a palavra-chave return fará que a função ira retorna o valor a direita dela
// quando chamada, nesse caso, resultado
// note também que as variáveis dentro da função divisao é diferente das variáveis da função multiplicacao
// que esta acima, pos apesar da assimilaridade do nome, elas têm escopo diferentes
function divisao(numero1,numero2){
    let resultado; // variável que so existe dentro da função
    resultado = numero1 / numero2
    return resultado // o que a função ira retorna ao ser chamada e a encerrara
}
let numero3 = 10
let numero4 = 5
let resultado = divisao(numero3,numero4)
// numero1 e numero2 dentro da função divisao iram receber os valores da variável numero3 e numero4
// respetivamente, a função divisao ira trabalhar com esses valores e ira retorna o resultado
// para a variável resultado
console.log(resultado)