// este arquivo trabalhará com o arquivo index4.html
// atuando como javascript externo

// no javascript existe algo chamado de eventos, eles fornecem
// a manipulação de acões do usuário como cliques, movimentos do mouse
// pressionamentos de teclas, e muito mais
// um exemplo abaixo:

// abaixo é a função em resposta a um evento
function apertoDoBotao(){
    alert('você apertou o botão')
}

// abaixo é a função em resposta a um evento
function passarMouse(){
    alert('passou o mouse no botao')
}

// abaixo é a função em resposta a um evento
// que terá acesso ao objeto Event passado por addEventListener
function apertaDOBotaoTerminal(event){
    console.log('Tipo do evento: ',event.type)
    console.log('Elemento com o addEventListener: ',event.currentTarget)
}

// abaixo é o javascript resgatando o elemento no html
const botao = document.getElementById('btn')
// abaixo, quando o evento onclick que significar quando clicado,
// ou seja, quando o elemento vinculado a constante botao for clicado
// ele respondera com a função apertoDoBotao
botao.onclick = apertoDoBotao;

// uma outra forma de fazer isso é com o método addEventListener
// ele adicionar uma especie de ouvinte ao elemento e passar para ele
// o tipo de interação ou evento e a função que executara quando o evento ocorrer
botao.addEventListener('mouseover',passarMouse);
// acima, o botao tem um ouvinte(addEventListener) que esperar um evento
// mouseover que significar quando o mouse passar pelo elemento
// executara a função passarMouse

// quando usado o addEventListener, ele é capaz de passar um objeto chamado event
// para a função que fará a manipulação do evento, esse objeto terá algumas
// propriedades que podem ser resgatadas como, por exemplo, o tipo de evento
// do objeto event, um exemplo abaixo:
const botao2 = document.getElementById('btn2')
botao2.addEventListener('click',apertaDOBotaoTerminal)
// Acima após o evento 'click' que significar quando clicado, será disparado
// a função apertaDOBotaoTerminal que automaticamente recebe o objeto event
// e dentro da função, ocorrerá a manipulação desse objeto, no caso da função
// ele apenas demonstrar o tipo de evento que o disparou e o objeto que o chamou.
// O objet event possui muito mais propriedades dos que a demonstrada

// Para remover o ouvinte(addEventListener) afim de não causar repetições de eventos
// usasse o método removeEventListener, é similar ao addEventListener
// onde antes dele é passado o elemento e depois, entre parênteses, passado o
// tipo de evento(como click) e a função, é importante prestar atenção no tipo de evento
// e a função, tem que ser os mesmo passados para addEventListener afim de não causar
// erros de logica, um exemplo abaixo:
botao.removeEventListener('mouseover',passarMouse);
// acima a constante botao tem seu ouvinte removido que indicar sobre o evento mouseover
// e a função passarMouse, sem essa linha de código, a linha 36 seria executada todas às
// vezes quando o mouse passar pelo botao

// Agora que vimos como executar e remover eventos, chegou a hora de saber outros tipos de evento
// envolvendo especificamente o mouse, como:
// click: Este evento é acionado quando um usuário clica em um elemento.
// dblclick: Este evento é acionado quando um usuário clica duas vezes rapidamente em um elemento.
// mousedown: Este evento é acionado quando o botão do mouse é pressionado sobre um elemento.
// mouseup: Este evento é acionado quando o botão do mouse é liberado após ter sido pressionado
// sobre um elemento.
// mousemove: Este evento é acionado quando o cursor do mouse se move sobre um elemento.
// mouseover: Este evento é acionado quando o cursor do mouse entra na área de um elemento.
// mouseout: Este evento é acionado quando o cursor do mouse deixa a área de um elemento.
// mouseenter: Este evento é acionado quando o cursor do mouse entra na área de um elemento,
// mas não se propaga aos elementos descendentes.
// mouseleave: Este evento é acionado quando o cursor do mouse deixa a área de um elemento,
// mas não se propaga aos elementos descendentes.
// Um exemplo abaixo envolvendo alguns novos tipos de eventos acima:
const botao3 = document.getElementById('btn3')
function mudarCor(event){
    event.currentTarget.style.background = 'yellow'
}
function mudarCor2(event){
    event.currentTarget.style.background = 'blue'
}
function mudarCor3(event){
    event.currentTarget.style.background = 'red'
}
function mudarCor4(event){
    event.currentTarget.style.background = 'white'
}
botao3.addEventListener('click',mudarCor);
botao3.addEventListener('mousedown',mudarCor2);
botao3.addEventListener('mouseover',mudarCor3);
botao3.addEventListener('mouseout',mudarCor4);
// acima, o elemento html associado a constante botao3 mudara de cor dependendo do tipo de evento
// ao clique, mudar a cor pra yellow, ao manter pressionado mudar para blue
// quando o mouse entrar na area do elemento, mudar pra red e quando deixar, mudar para white