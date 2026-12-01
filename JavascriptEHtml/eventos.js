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
function passarMouse(){
    alert('passou o mouse no botao')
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