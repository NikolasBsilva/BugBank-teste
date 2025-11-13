/// <reference types="cypress"/>
import { faker } from '@faker-js/faker';

describe('Funcionalidade: Trasferencia', () => {

    beforeEach(() => {
     cy.visit('http://localhost:3000/')

        
    });

    it('Deve fazer transferencia', () => {
        cy.get('.ihdmxA').click();
        cy.get(':nth-child(2) > .input__default').type('nikolasQA@gmail.com', { force: true });
        cy.get(':nth-child(3) > .input__default').type('Nikolas Bezerra da Silva', { force: true } )
        cy.get(':nth-child(4) > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type('Teste123,@', { force: true })
        cy.get(':nth-child(5) > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type('Teste123,@', { force: true })
        cy.get('#toggleAddBalance').click({ force: true });
        cy.get('.styles__ContainerFormRegister-sc-7fhc7g-0 > .style__ContainerButton-sc-1wsixal-0').click({force: true})
        cy.get('#modalText').should('contain', 'criada com sucesso')
        cy.wait(2000)
        cy.get('#btnCloseModal').click()

            // Deve acessar a conta recém cadastrada 

        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > :nth-child(1) > .input__default').type("nikolasQA@gmail.com")
        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > .login__password > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type('Teste123,@')
        cy.get('.otUnI').click()

        cy.get('#textAccountNumber > span').invoke('text').then(text => {
            const match = text.match(/([\d]+\-[\d]+)/);
            const accountNumber = match ? match[1] : text.trim();
              cy.wrap(accountNumber).as('accountNumber');
        
              cy.get('#btn-TRANSFERÊNCIA').then(acc =>{
                cy.get('#btn-TRANSFERÊNCIA').click()
                cy.get(':nth-child(1) > .input__default').type(acc)
                cy.get('.styles__ContainerFormTransfer-sc-1oow0wh-0 > :nth-child(2) > .input__default').type('50')

              })


            

        });



        // deve acessar a aba de trasnferência
        const nome = faker.person.fullName()
        const email = faker.internet.email()
        const senha = faker.internet.password()

        cy.get('.ihdmxA').click();
        cy.get(':nth-child(2) > .input__default').type(email, { force: true });
        cy.get(':nth-child(3) > .input__default').type(nome, { force: true } )
        cy.get(':nth-child(4) > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type(senha, { force: true })
        cy.get(':nth-child(5) > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type(senha, { force: true })
        cy.get('#toggleAddBalance').click({ force: true });
        cy.get('.styles__ContainerFormRegister-sc-7fhc7g-0 > .style__ContainerButton-sc-1wsixal-0').click({force: true})
        cy.get('#modalText').should('contain', 'criada com sucesso')
        cy.wait(2000)
        cy.get('#btnCloseModal').click()

            // Deve acessar a conta recém cadastrada 

        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > :nth-child(1) > .input__default').type("nikolasQA@gmail.com")
        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > .login__password > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type('Teste123,@')
        cy.get('.otUnI').click()

        cy.get('#btn-TRANSFERÊNCIA').click()
        cy.wait(3000)
        



    });



});