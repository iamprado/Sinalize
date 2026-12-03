var database = require("../database/config");

function listarPorUsuario(idUsuario) {
    var instrucaoSql = `
        SELECT id, tema, modo, acertos, total_perguntas,
               DATE_FORMAT(data_hora, '%Y-%m-%d') AS dia
          FROM tentativa
         WHERE fk_usuario = ${idUsuario}
         ORDER BY data_hora;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function listarErrosUltima(idUsuario) {
    var instrucaoSql = `
        SELECT sinal
          FROM resposta
         WHERE acertou = 0
           AND fk_tentativa = (SELECT MAX(id) FROM tentativa WHERE fk_usuario = ${idUsuario});
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function registrarTentativa(idUsuario, tema, modo, acertos, total) {
    var instrucaoSql = `
        INSERT INTO tentativa (fk_usuario, tema, modo, acertos, total_perguntas)
        VALUES (${idUsuario}, '${tema}', '${modo}', ${acertos}, ${total});
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function registrarRespostas(idTentativa, respostas) {
    var valores = [];
    for (var i = 0; i < respostas.length; i++) {
        var acertou = 0;
        if (respostas[i].acertou == true) {
            acertou = 1;
        }
        valores.push(`(${idTentativa}, '${respostas[i].sinal}', ${acertou})`);
    }

    var instrucaoSql = `
        INSERT INTO resposta (fk_tentativa, sinal, acertou)
        VALUES ${valores.join(", ")};
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function mediaPorTema(idUsuario) {
    var instrucaoSql = `
        SELECT tema,
               ROUND(AVG(acertos / total_perguntas) * 100) AS media
          FROM tentativa
         WHERE fk_usuario = ${idUsuario}
         GROUP BY tema;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function sinaisMaisErrados(idUsuario) {
    var instrucaoSql = `
        SELECT r.sinal, COUNT(*) AS erros
          FROM resposta r
          JOIN tentativa t ON r.fk_tentativa = t.id
         WHERE t.fk_usuario = ${idUsuario}
           AND r.acertou = 0
         GROUP BY r.sinal
         ORDER BY erros DESC
         LIMIT 5;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    listarPorUsuario,
    listarErrosUltima,
    registrarTentativa,
    registrarRespostas,
    mediaPorTema,
    sinaisMaisErrados
};
