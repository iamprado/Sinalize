
var alfabeto = [
    { nome: "A", arquivo: "assets/sinais/alfabeto/A.png", tipo: "foto" },
    { nome: "B", arquivo: "assets/sinais/alfabeto/B.png", tipo: "foto" },
    { nome: "C", arquivo: "assets/sinais/alfabeto/C.png", tipo: "foto" },
    { nome: "D", arquivo: "assets/sinais/alfabeto/D.png", tipo: "foto" },
    { nome: "E", arquivo: "assets/sinais/alfabeto/E.png", tipo: "foto" },
    { nome: "F", arquivo: "assets/sinais/alfabeto/F.png", tipo: "foto" },
    { nome: "G", arquivo: "assets/sinais/alfabeto/G.png", tipo: "foto" },
    { nome: "H", arquivo: "assets/sinais/alfabeto/H.mp4", tipo: "video" },
    { nome: "I", arquivo: "assets/sinais/alfabeto/I.png", tipo: "foto" },
    { nome: "J", arquivo: "assets/sinais/alfabeto/J.mp4", tipo: "video" },
    { nome: "K", arquivo: "assets/sinais/alfabeto/K.mp4", tipo: "video" },
    { nome: "L", arquivo: "assets/sinais/alfabeto/L.png", tipo: "foto" },
    { nome: "M", arquivo: "assets/sinais/alfabeto/M.png", tipo: "foto" },
    { nome: "N", arquivo: "assets/sinais/alfabeto/N.png", tipo: "foto" },
    { nome: "O", arquivo: "assets/sinais/alfabeto/O.png", tipo: "foto" },
    { nome: "P", arquivo: "assets/sinais/alfabeto/P.png", tipo: "foto" },
    { nome: "Q", arquivo: "assets/sinais/alfabeto/Q.jpeg", tipo: "foto" },
    { nome: "R", arquivo: "assets/sinais/alfabeto/R.png", tipo: "foto" },
    { nome: "S", arquivo: "assets/sinais/alfabeto/S.png", tipo: "foto" },
    { nome: "T", arquivo: "assets/sinais/alfabeto/T.png", tipo: "foto" },
    { nome: "U", arquivo: "assets/sinais/alfabeto/U.png", tipo: "foto" },
    { nome: "V", arquivo: "assets/sinais/alfabeto/V.png", tipo: "foto" },
    { nome: "W", arquivo: "assets/sinais/alfabeto/W.png", tipo: "foto" },
    { nome: "X", arquivo: "assets/sinais/alfabeto/X.mp4", tipo: "video" },
    { nome: "Y", arquivo: "assets/sinais/alfabeto/Y.mp4", tipo: "video" },
    { nome: "Z", arquivo: "assets/sinais/alfabeto/Z.mp4", tipo: "video" }
];

var cumprimentos = [
    { nome: "Oi", arquivo: "assets/sinais/cumprimentos/oi.mp4", tipo: "video" },
    { nome: "Tchau", arquivo: "assets/sinais/cumprimentos/tchau.mp4", tipo: "video" },
    { nome: "Bom dia", arquivo: "assets/sinais/cumprimentos/bom-dia.mp4", tipo: "video" },
    { nome: "Boa tarde", arquivo: "assets/sinais/cumprimentos/boa-tarde.mp4", tipo: "video" },
    { nome: "Boa noite", arquivo: "assets/sinais/cumprimentos/boa-noite.mp4", tipo: "video" },
    { nome: "Tudo bem?", arquivo: "assets/sinais/cumprimentos/tudo-bem.mp4", tipo: "video" },
    { nome: "Obrigado", arquivo: "assets/sinais/cumprimentos/obrigado.mp4", tipo: "video" },
    { nome: "Por favor", arquivo: "assets/sinais/cumprimentos/por-favor.mp4", tipo: "video" },
    { nome: "Desculpa", arquivo: "assets/sinais/cumprimentos/desculpa.mp4", tipo: "video" },
    { nome: "Prazer em conhecer", arquivo: "assets/sinais/cumprimentos/prazer-em-conhecer.mp4", tipo: "video" },
    { nome: "Nome", arquivo: "assets/sinais/cumprimentos/nome.mp4", tipo: "video" },
    { nome: "Sinal de nome", arquivo: "assets/sinais/cumprimentos/sinal-de-nome.mp4", tipo: "video" }
];

var familia = [
    { nome: "Família", arquivo: "assets/sinais/familia/familia.mp4", tipo: "video" },
    { nome: "Mãe", arquivo: "assets/sinais/familia/mae.mp4", tipo: "video" },
    { nome: "Pai", arquivo: "assets/sinais/familia/pai.mp4", tipo: "video" },
    { nome: "Filho", arquivo: "assets/sinais/familia/filho.mp4", tipo: "video" },
    { nome: "Filha", arquivo: "assets/sinais/familia/filha.mp4", tipo: "video" },
    { nome: "Irmão", arquivo: "assets/sinais/familia/irmao.mp4", tipo: "video" },
    { nome: "Irmã", arquivo: "assets/sinais/familia/irma.mp4", tipo: "video" },
    { nome: "Avô", arquivo: "assets/sinais/familia/avo-masculino.mp4", tipo: "video" },
    { nome: "Avó", arquivo: "assets/sinais/familia/avo-feminino.mp4", tipo: "video" },
    { nome: "Tio", arquivo: "assets/sinais/familia/tio.mp4", tipo: "video" },
    { nome: "Tia", arquivo: "assets/sinais/familia/tia.mp4", tipo: "video" },
    { nome: "Primo", arquivo: "assets/sinais/familia/primo.mp4", tipo: "video" }
];

var cores = [
    { nome: "Cor", arquivo: "assets/sinais/cores/cor.mp4", tipo: "video" },
    { nome: "Vermelho", arquivo: "assets/sinais/cores/vermelho.mp4", tipo: "video" },
    { nome: "Azul", arquivo: "assets/sinais/cores/azul.mp4", tipo: "video" },
    { nome: "Amarelo", arquivo: "assets/sinais/cores/amarelo.mp4", tipo: "video" },
    { nome: "Verde", arquivo: "assets/sinais/cores/verde.mp4", tipo: "video" },
    { nome: "Laranja", arquivo: "assets/sinais/cores/laranja.mp4", tipo: "video" },
    { nome: "Roxo", arquivo: "assets/sinais/cores/roxo.mp4", tipo: "video" },
    { nome: "Rosa", arquivo: "assets/sinais/cores/rosa.mp4", tipo: "video" },
    { nome: "Preto", arquivo: "assets/sinais/cores/preto.mp4", tipo: "video" },
    { nome: "Branco", arquivo: "assets/sinais/cores/branco.mp4", tipo: "video" },
    { nome: "Cinza", arquivo: "assets/sinais/cores/cinza.mp4", tipo: "video" }
];

var sentimentos = [
    { nome: "Feliz", arquivo: "assets/sinais/sentimentos/feliz.mp4", tipo: "video" },
    { nome: "Triste", arquivo: "assets/sinais/sentimentos/triste.mp4", tipo: "video" },
    { nome: "Bravo", arquivo: "assets/sinais/sentimentos/bravo.mp4", tipo: "video" },
    { nome: "Medo", arquivo: "assets/sinais/sentimentos/medo.mp4", tipo: "video" },
    { nome: "Cansado", arquivo: "assets/sinais/sentimentos/cansado.mp4", tipo: "video" },
    { nome: "Amor", arquivo: "assets/sinais/sentimentos/amor.mp4", tipo: "video" },
    { nome: "Saudade", arquivo: "assets/sinais/sentimentos/saudade.mp4", tipo: "video" },
    { nome: "Vergonha", arquivo: "assets/sinais/sentimentos/vergonha.mp4", tipo: "video" },
    { nome: "Calmo", arquivo: "assets/sinais/sentimentos/calmo.mp4", tipo: "video" },
    { nome: "Preocupado", arquivo: "assets/sinais/sentimentos/preocupado.mp4", tipo: "video" }
];

var tempo = [
    { nome: "Domingo", arquivo: "assets/sinais/tempo/domingo.mp4", tipo: "video" },
    { nome: "Segunda", arquivo: "assets/sinais/tempo/segunda.mp4", tipo: "video" },
    { nome: "Terça", arquivo: "assets/sinais/tempo/terca.mp4", tipo: "video" },
    { nome: "Quarta", arquivo: "assets/sinais/tempo/quarta.mp4", tipo: "video" },
    { nome: "Quinta", arquivo: "assets/sinais/tempo/quinta.mp4", tipo: "video" },
    { nome: "Sexta", arquivo: "assets/sinais/tempo/sexta.mp4", tipo: "video" },
    { nome: "Sábado", arquivo: "assets/sinais/tempo/sabado.mp4", tipo: "video" },
    { nome: "Janeiro", arquivo: "assets/sinais/tempo/janeiro.mp4", tipo: "video" },
    { nome: "Fevereiro", arquivo: "assets/sinais/tempo/fevereiro.mp4", tipo: "video" },
    { nome: "Março", arquivo: "assets/sinais/tempo/marco.mp4", tipo: "video" },
    { nome: "Abril", arquivo: "assets/sinais/tempo/abril.mp4", tipo: "video" },
    { nome: "Maio", arquivo: "assets/sinais/tempo/maio.mp4", tipo: "video" },
    { nome: "Junho", arquivo: "assets/sinais/tempo/junho.mp4", tipo: "video" },
    { nome: "Julho", arquivo: "assets/sinais/tempo/julho.mp4", tipo: "video" },
    { nome: "Agosto", arquivo: "assets/sinais/tempo/agosto.mp4", tipo: "video" },
    { nome: "Setembro", arquivo: "assets/sinais/tempo/setembro.mp4", tipo: "video" },
    { nome: "Outubro", arquivo: "assets/sinais/tempo/outubro.mp4", tipo: "video" },
    { nome: "Novembro", arquivo: "assets/sinais/tempo/novembro.mp4", tipo: "video" },
    { nome: "Dezembro", arquivo: "assets/sinais/tempo/dezembro.mp4", tipo: "video" }
];

var alimentos = [
    { nome: "Maçã", arquivo: "assets/sinais/alimentos/maca.mp4", tipo: "video" },
    { nome: "Banana", arquivo: "assets/sinais/alimentos/banana.mp4", tipo: "video" },
    { nome: "Uva", arquivo: "assets/sinais/alimentos/uva.mp4", tipo: "video" },
    { nome: "Morango", arquivo: "assets/sinais/alimentos/morango.mp4", tipo: "video" },
    { nome: "Café da manhã", arquivo: "assets/sinais/alimentos/cafe-da-manha.mp4", tipo: "video" },
    { nome: "Almoço", arquivo: "assets/sinais/alimentos/almoco.mp4", tipo: "video" },
    { nome: "Jantar", arquivo: "assets/sinais/alimentos/jantar.mp4", tipo: "video" }
];

var profissoes = [
    { nome: "Médico", arquivo: "assets/sinais/profissoes/medico.mp4", tipo: "video" },
    { nome: "Motorista", arquivo: "assets/sinais/profissoes/motorista.mp4", tipo: "video" },
    { nome: "Policial", arquivo: "assets/sinais/profissoes/policial.mp4", tipo: "video" },
    { nome: "Intérprete", arquivo: "assets/sinais/profissoes/interprete.mp4", tipo: "video" },
    { nome: "Cozinheiro", arquivo: "assets/sinais/profissoes/cozinheiro.mp4", tipo: "video" },
    { nome: "Casa", arquivo: "assets/sinais/profissoes/casa.mp4", tipo: "video" },
    { nome: "Escola", arquivo: "assets/sinais/profissoes/escola.mp4", tipo: "video" },
    { nome: "Hospital", arquivo: "assets/sinais/profissoes/hospital.mp4", tipo: "video" },
    { nome: "Mercado", arquivo: "assets/sinais/profissoes/mercado.mp4", tipo: "video" },
    { nome: "Banco", arquivo: "assets/sinais/profissoes/banco.mp4", tipo: "video" },
    { nome: "Igreja", arquivo: "assets/sinais/profissoes/igreja.mp4", tipo: "video" }
];

var animais = [
    { nome: "Cachorro", arquivo: "assets/sinais/animais/cachorro.mp4", tipo: "video" },
    { nome: "Gato", arquivo: "assets/sinais/animais/gato.mp4", tipo: "video" },
    { nome: "Pássaro", arquivo: "assets/sinais/animais/passaro.mp4", tipo: "video" },
    { nome: "Peixe", arquivo: "assets/sinais/animais/peixe.mp4", tipo: "video" },
    { nome: "Cavalo", arquivo: "assets/sinais/animais/cavalo.mp4", tipo: "video" },
    { nome: "Vaca", arquivo: "assets/sinais/animais/vaca.mp4", tipo: "video" },
    { nome: "Leão", arquivo: "assets/sinais/animais/leao.mp4", tipo: "video" },
    { nome: "Macaco", arquivo: "assets/sinais/animais/macaco.mp4", tipo: "video" }
];

var temas = {
    alfabeto: { titulo: "Alfabeto", sinais: alfabeto, item: "letra", itens: "letras" },
    cumprimentos: { titulo: "Cumprimentos", sinais: cumprimentos, item: "sinal", itens: "sinais" },
    familia: { titulo: "Família", sinais: familia, item: "sinal", itens: "sinais" },
    cores: { titulo: "Cores", sinais: cores, item: "sinal", itens: "sinais" },
    sentimentos: { titulo: "Sentimentos", sinais: sentimentos, item: "sinal", itens: "sinais" },
    tempo: { titulo: "Tempo e calendário", sinais: tempo, item: "sinal", itens: "sinais" },
    alimentos: { titulo: "Alimentos", sinais: alimentos, item: "sinal", itens: "sinais" },
    profissoes: { titulo: "Profissões e lugares", sinais: profissoes, item: "sinal", itens: "sinais" },
    animais: { titulo: "Animais", sinais: animais, item: "sinal", itens: "sinais" }
};

function buscarSinal(nome) {
    var listaDeTemas = [alfabeto, cumprimentos, familia, cores, sentimentos, tempo, alimentos, profissoes, animais];

    for (var t = 0; t < listaDeTemas.length; t++) {
        var sinais = listaDeTemas[t];
        for (var i = 0; i < sinais.length; i++) {
            if (sinais[i].nome == nome) {
                return sinais[i];
            }
        }
    }
    return null;
}

function htmlDoSinal(sinal) {
    var seFaltar = `this.outerHTML = '<div class=&quot;sinal-faltando&quot;>Vídeo<small>em breve</small></div>'`;

    if (sinal.tipo == "video") {
        return `<video src="${sinal.arquivo}" autoplay loop muted playsinline aria-label="Sinal ${sinal.nome} em Libras" onerror="${seFaltar}"></video>`;
    }
    return `<img src="${sinal.arquivo}" alt="Sinal ${sinal.nome} em Libras" onerror="${seFaltar}">`;
}
