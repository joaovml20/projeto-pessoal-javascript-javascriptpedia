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