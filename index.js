var MySQLConnection = /** @class */ (function () {
    function MySQLConnection() {
    }
    MySQLConnection.prototype.buscarDadosFinanceiros = function () {
        console.log("[INFRA] Conectando ao MySQL e buscando lançamentos...");
        return ["Receita. R$15.000.00", "Despesa: R$8.200.00", "Lucro: R$6.800.00"];
    };
    return MySQLConnection;
}());
var SmtpEmailSender = /** @class */ (function () {
    function SmtpEmailSender() {
    }
    SmtpEmailSender.prototype.enviarEmail = function (destino, mensagem) {
        console.log("INFRA Enviando email para ".concat(destino, " com a ").concat(mensagem));
    };
    return SmtpEmailSender;
}());
;
var GeradorRelatorioLegado = /** @class */ (function () {
    function GeradorRelatorioLegado() {
    }
    GeradorRelatorioLegado.prototype.processarEMandar = function (destino) {
        // VIOLACAO: Acomplamento rigido via operado 'new' 
        var banco = new MySQLConnection();
        var emailSender = new SmtpEmailSender();
        var dados = banco.buscarDadosFinanceiros();
        var relatorioFormatado = "---Relatorio Financeiro:\n".concat(dados.join("\n"));
        emailSender.enviarEmail(destino, relatorioFormatado);
    };
    return GeradorRelatorioLegado;
}());
var ger = new GeradorRelatorioLegado();
console.log(ger.processarEMandar("Loja"));
