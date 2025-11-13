
Cypress.Commands.add('Cadastro', (email, nome, senha, confirmarSenha) => {
        cy.get(':nth-child(2) > .input__default').type(email)
        cy.get(':nth-child(3) > .input__default').type(nome);
        cy.get(':nth-child(4) > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type(senha);
        cy.get(':nth-child(5) > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type(confirmarSenha);




})
