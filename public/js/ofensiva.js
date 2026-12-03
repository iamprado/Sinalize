
function formatarData(data) {
    var ano = data.getFullYear();
    var mes = String(data.getMonth() + 1).padStart(2, "0");
    var dia = String(data.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
}

function contarOfensiva(tentativas) {
    var dias = [];
    for (var i = 0; i < tentativas.length; i++) {
        if (dias.indexOf(tentativas[i].dia) == -1) {
            dias.push(tentativas[i].dia);
        }
    }

    var esperado = new Date();
    var jogouHoje = dias[dias.length - 1] == formatarData(esperado);
    if (jogouHoje == false) {
        esperado.setDate(esperado.getDate() - 1);
    }

    var ofensiva = 0;
    for (var j = dias.length - 1; j >= 0; j--) {
        if (dias[j] == formatarData(esperado)) {
            ofensiva++;
            esperado.setDate(esperado.getDate() - 1);
        } else {
            break;
        }
    }

    return { dias: ofensiva, jogouHoje: jogouHoje };
}
