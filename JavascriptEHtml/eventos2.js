// este arquivo trabalhará com o arquivo index5.html
// atuando como javascript externo

// no arquivo eventos.js nesta mesma pasta
// vimos alguns eventos e como chamamos eles
// neste arquivo terá mais eventos

// Alguns eventos relacionados ao teclado são:
// keydown: este evento é acionado quando uma tecla é pressionada.
// keyup: Este evento é acionado quando uma tecla é liberada após
// ter sido pressionada.
// Um exemplo com os eventos acima:
const mensagem = document.getElementById('mensagem')
const caixa = document.getElementById('caixa')
caixa.addEventListener('keydown', function(event){
    if(event.key == 'Enter'){
        mensagem.textContent = 'Você pressionou Enter'
        event.preventDefault()
    }
})
// Acima as linhas 13 e 14 fazem a conexão com os elementos html de index5.html
// após, na linha 15, a constante caixa recebe um ouvinte de eventos que por sua vez
// recebe o tipo de evento 'keydown' e a passagem de uma função, note que a função não é
// chamada de nenhum lugar e recebe o objeto event, ela é criada e passada para o ouvinte
// diretamente, após isso na linha 16, dentro da função, o conteúdo dentro de if será
// executado quando a tecla pressionada for 'Enter', mas como saber qual tecla foi pressionada?
// Lembre-se do objeto event, ele possui variás propriedades, entre elas, a teclar pressionar
// para a execução bem sucedida do evento keydown, logo acessando a propriedade da teclada
// pressionada(.key) do event, ele fará a comparação, e caso for 'Enter', if será executado
// que por sua vez, mudar o texto da tag html vinculada a variável mensagem visto
// na linha 17
// por fim, na linha 28, uma outra propriedade de event é executada, .preventDefault()
// essa propriedade impedir a execução de qualquer outra ação da tecla 'Enter'
// ao fim do evento

// um outro exemplo, usando a mesma logica da manipulação de evento acima, mas com
// keyup:
caixa.addEventListener('keyup', function(event){
    if(event.key == 'Escape'){
        this.value = ''
        mensagem.textContent = 'Texto apagado com sucesso com a tecla esc'
    }
})
// Acima, o evento keyup com a tecla Escape faz com que o valor do conteúdo
// seja vazio, podemos ver isso na linha 40, onde this se refere ao próprio
// elemento raiz de todo o conteúdo que nesse caso é a caixa, e seu valor que
// nesse caso é um texto, se tornar vazio. A função manipuladora ou função em
// resposta a um evento também mudar o texto da constante mensagem para gerar
// um feedback

// Mais alguns eventos, dessa vez envolvendo a interface do usuário(UI):
// load: este evento é acionado quando uma página ou um recurso é completamente carregado.
// resize: Este evento é acionado quando a janela do navegador é redimensionada pelo usuário.
// scroll: Este evento é acionado quando o usuário rola a página para cima ou para baixo.
// focus: Este evento é acionado quando um elemento da página recebe o foco, geralmente
// por meio de uma ação do usuário, como clicar em um campo de entrada.
// blur: Este evento é acionado quando um elemento da página perde o foco, ou seja, quando o
// usuário muda o foco para outro elemento.
// select: Este evento é acionado quando o usuário seleciona texto em um elemento de entrada
// de texto ou área de texto.
// Um exemplo com os eventos acima:
window.addEventListener('load', function(){
    console.log('Pagina carregada')
})
// acima, window se refere a janela do navegador, ou seja, a janela que o usuário está vendo,
// então, quando a janela que o usuário verá carregar completamente a função que foi passada
// diretamente ao addEventListener executará, que por sua vez, apenas imprime uma mensagem
// no terminal com console.log, isso por conta do tipo de evento load
// window pode ter algumas propriedades, um exemplo abaixo:
window.addEventListener('resize', function(){
    const infoJanela = document.getElementById('infoJanela')
    infoJanela.textContent = `Tamanho da janela: ${window.innerHeight}px largura da janela: ${window.innerWidth}px`
})
// acima, quando a janela é redimensionada, o evento do tipo resize é ativo, e a função direta dele
// apenas gerar um feedback sobre o tamanho da janela e a largura que é carregada no texto do elemento
// html vinculada a variável infoJanela

//  Mais alguns eventos, dessa vez envolvendo o documento como um todo
//  esse tipo de evento envolve toda a aplicação da pagina com html, alguns tipos abaixo:
//  DOMContentLoaded: Este evento é disparado quando o HTML inicial do documento foi completamente carregado e analisado,
//  sem esperar pelo CSS, imagens e subframes para terminar de carregar.
//  load: O evento load é disparado quando a página inteira (incluindo todos os recursos dependentes como imagens e
//  folhas de estilo) foi completamente carregada.
//  beforeunload: Este evento é usado para executar ações quando o usuário está prestes a sair da página.
//  unload: Disparado quando o documento está sendo descarregado (por exemplo, quando o usuário navega para outra página,
//  fecha a janela ou recarrega a página).
// um exemplo com alguns eventos acima:
document.addEventListener('DOMContentLoaded', function(){
    console.log('html carregado com sucesso')
    console.log('teste')
})
// acima, document se refere ao documento que contém o html, ou seja, a raiz da página e quando carregado
// exibe uma mensagem no terminal graças ao evento DOMContentLoaded