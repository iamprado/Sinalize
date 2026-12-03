var express = require("express");
var router = express.Router();

var tentativaController = require("../controllers/tentativaController");

router.get("/usuario/:idUsuario", function (req, res) {
    tentativaController.listarPorUsuario(req, res);
});

router.get("/usuario/:idUsuario/erros", function (req, res) {
    tentativaController.listarErrosUltima(req, res);
});

router.get("/usuario/:idUsuario/media-por-tema", function (req, res) {
    tentativaController.mediaPorTema(req, res);
});

router.get("/usuario/:idUsuario/mais-errados", function (req, res) {
    tentativaController.sinaisMaisErrados(req, res);
});

router.post("/registrar", function (req, res) {
    tentativaController.registrar(req, res);
});

module.exports = router;
