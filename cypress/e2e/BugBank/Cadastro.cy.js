/// <reference types="cypress"/>



describe('Funcionalidade: Testar todas as funcionalidades Login, Cadastro, Trasferencia, Pagamento, extrato', () => {
    beforeEach(() => {
     cy.visit('http://localhost:3000/')
    });

    it('Deve cadastrar com sucesso', () => {
        cy.get('.ihdmxA').click()
        cy.get(':nth-child(2) > .input__default').type("NikolasQA@gmail.com" , {force: true} )
        cy.get(':nth-child(3) > .input__default').type("Nikolas B Silva", {force: true})
        cy.get(':nth-child(4) > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type('Teste123', {force: true})
        cy.get(':nth-child(5) > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type('Teste123', {force: true})
        cy.get('#toggleAddBalance').click({force: true})
        cy.get('.styles__ContainerFormRegister-sc-7fhc7g-0 > .style__ContainerButton-sc-1wsixal-0').click({force: true})
        cy.get('#modalText').should("contain", "foi criada com sucesso" )
        cy.get('#btnCloseModal').click()

        //entrar na conta recém cadastrada
        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > :nth-child(1) > .input__default').type('NikolasQA@gmail.com')
        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > .login__password > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type('Teste123')
        cy.get('.otUnI').click()

        cy.get('.home__ContainerText-sc-1auj767-7 > :nth-child(2)').should("contain", "bem vindo ao BugBank :)")


        



    })

    

    

    
});