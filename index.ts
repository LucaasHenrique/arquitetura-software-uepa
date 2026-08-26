interface Database {
    buscarDadosFinanceiros(): string[];
}

interface EmailSender {
    enviarEmail(destino: string, mensagem: string): void;
}

class MySQLConnection implements Database {
    public buscarDadosFinanceiros(): string[] {
        console.log("[INFRA] Conectando ao MySQL e buscando lançamentos...")
        return  ["Receita. R$15.000.00", "Despesa: R$8.200.00", "Lucro: R$6.800.00"];
    }
}

class SmtpEmailSender implements EmailSender {
    public enviarEmail(destino: string, mensagem: string): void {
        console.log(`INFRA Enviando email para ${destino} com a ${mensagem}`);
    }
};

class GeradorRelatorio {

    constructor(private banco: Database, private emailSender: EmailSender) {};

    public processarEMandar(destino: string): void {
        const dados = this.banco.buscarDadosFinanceiros();

        const relatorioFormatado =
            `--- Relatorio Financeiro:\n${dados.join("\n")}`;

        this.emailSender.enviarEmail(destino, relatorioFormatado);
    }
}

const bd = new MySQLConnection();
const email = new SmtpEmailSender();

const relatorio = new GeradorRelatorio(bd, email);

relatorio.processarEMandar("lucas@gmail.com");
