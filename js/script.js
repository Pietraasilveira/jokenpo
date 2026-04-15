//Lista com as opções do jogo
const opcoes = ['pedra', 'papel', 'tesoura'];

//Guarda o que o jogador escolheu
let escolha ='';

//Guarda os pontos do jogador
let pontosJogador = 0;

//Guarda os pontos do computador
let pontosComputador = 0;

//Regras do Jogo:
// cada opção vence a opção indicada
const regras = {
    'pedra': 'tesoura',
    'papel': 'pedra',
    'tesoura': 'papel'
};

function gerarNumeroAleatorio(){
    //Gera um numero aletório para escolher pedra, papel ou tesoura
    return Math.floor(Math.random() * opcoes.length)

}
//Função que volta o visual dos botões ao normal
function resetarFiltros() {
    //Passa por cada opção do jogo
    opcoes.forEach(opcao => {
        //Pega o botão pelo nome da opção
        const botao = document.querySelector(`#${opcao}`)

        //Deixa o botão com brilho normal
        botao.style.filter = 'brightness(100%)';
    });
}

//Função que configura o que acontece com os botões
function configurarEventosBotoes() {
    //Passa cada opção do jogo
    opcoes.forEach(opcao => {
        //Pegar o botão da tela
        const botao = document.querySelector(`#${opcao}`)
        //Quando o mouse passar por cima do botão
        botao.addEventListener('mouseover', () => {
            //Aplicar uma animação
            botao.classList.add('a-jello-horizontal')
        })

         //Quando o mouse sair de cima do botão
        botao.addEventListener('mouseout', () => {
            //Remover a animação
            botao.classList.remove('a-jello-horizontal')
        })

        //Quando o botão for clicado
        botao.addEventListener('click', () => {

            //Remove o destaque de todos os botões
            resetarFiltros();

            //Escurece o botão clicado
            botao.style.filter = 'brightness(50%)';

            //Guarda a escolha do jogador
            escolha = opcao

            //Mostra no console o que foi escolhido
            console.log('Jogador escolheu: ', opcao)
        })
    });
}

//Função que faz o computador jogar
function jogarComputador() {
    //Sorteia uma opçõa para o computador
    const numeroAleatorio = gerarNumeroAleatorio()
    const escolhaComputador = opcoes[numeroAleatorio]

    //Mostra no console o que o computador escolheu
    console.log('Computador escolheu: ', escolhaComputador)

    //Pegar o botão do computador na tela
    const botaoComputador = document.querySelector(`#${escolhaComputador}-pc`)

    //Destaca a escolha do computador
    botaoComputador.style.filter = 'brightness(100%)'
    botaoComputador.classList.add('a-jello-horizontal')

    //Se Jogador e computador escolherem igual
    if (escolha === escolhaComputador) {
        console.log('Empate!')
        //Se o jogador vencer
    } else if (regras[escolha] === escolhaComputador) {
        console.log('Jogador vence!')
        pontosJogador++
        //Se o computador vencer
    } else {
        console.log('Você perdeu!')
        pontosComputador++
    }

    //Mostrar os pontos do jogador na tela
    document.querySelector('#pontos-jogador').innerHTML = pontosJogador

    //Mostrar os pontos do computador na tela
    document.querySelector('#pontos-maquina').innerHTML = pontosComputador

    //Após 3 segundos, remove o destaque do computador
    setTimeout(() => {
        botaoComputador.style.filter = 'brightness(0%)'
        botaoComputador.classList.remove('a-jello-horizontal')
    }, 3000)
}

//Espera a página carregar
document.addEventListener('DOMContentLoaded', () => {
    //Ativa os botões do jogo
    configurarEventosBotoes()

    //Quanddo clicar no botão de "jogar", o computador joga
    document.querySelector('button').addEventListener('click', jogarComputador)
})