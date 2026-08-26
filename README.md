A estrutura abaixo orienta como elaborar a documentação e a justificativa técnica exigida na
entrega.
Atividade Prática: Refatoração de Arquitetura de Software
Aluno(a): Lucas Henrique Oliveira
Matrícula: 20240014554
Disciplina: Arquitetura de Software - Prof. Jacqueline Teixeira

***

1. Análise do Código Legado e Violações Encontradas
No código original fornecido, observamos os seguintes problemas estruturais:

Alto Acoplamento Concreto: 

Há uma forte dependencia entre as classes de gerar o relatorio formatado e a classe de mysql connection, o metodo `processarEMandar` instacia diretamente a classe
mysql connection, ou seja, caso a classe mysql connection tenha alterações o codigo no metodo também deverá ser alterado. O correto seria criar um contrato usando interfaces para intermediar a conversa de mysql connection com `processarEMandar`, ou seja, impedir que o gerador de relatorio conheca diretamente o `MySQLConnection`;

Violação do DIP:

O metodo `processarEMandar` não deveria depender diretamente da implementação concreta da classe `MySQLConnection`, o que viola a inversão de dependencia, o correto seria depender de um contrato abstrato que permite diferentes implementações, então no caso de mudança de um postgres para mysql nada na classe `GeradorRelatorio` seria de fato alterado.

Violação do OCP:

O metodo `processarEMandar` especifica que o metodo de notificação vai ser email, porem isso deveria ser algo generico, pois no futuro poderiamos querer mudar de email para SMS. No caso de mundaça teremos que reescrever todo o modulo de de notificação. OCP diz que o codigo deve ser aberto para extensão e fechado para modificação, portanto alterar o codigo para cada serviço especifico é errado.

Impossibilidade de Testes Unitários:

Instaciar diretamente varias dependencias dificulta a criação de mocks necessários para os testes unitários.

***

2. Mudanças Efetuadas e Justificativa Técnica

1. Criação de Contratos (Interfaces):

Justificativa: Interfaces criam contratos genéricos que flexibilizam mudanças futuras e facilitam o desenvolvimento de codigo.


2. Injeção de Dependência (DI):
Justificativa:

Delegar a injeção de dependencia ajudar a evitar problemas que podem acontecer quando ocorrem mudanças nos metodos injetados

*** 

3. Extensão via Princípio Aberto/Fechado (OCP):

Justificativa:

Evita que seja necessário fazer grandes mudanças na estrutura ja existente em casos de mudança de provedor de determinada funcionalidade.

3. Como Executar o Projeto
# Instalar dependências
npm install
# Compilar e executar o código refatorado
npx ts-node src/index.ts
