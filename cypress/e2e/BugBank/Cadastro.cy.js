/// <reference types="cypress"/>
import { faker } from '@faker-js/faker';

describe('Funcionalidade: Testar Cadastro e Login', () => {
    beforeEach(() => {
     cy.visit('http://localhost:3000/')
    });

    it('Deve cadastrar com sucesso', () => {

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
        cy.wait(3000)
        cy.get('.home__ContainerLink-sc-1auj767-2').click()

    });

    it.only('Deve cadastrar com dados fake', () => {
        const nome = faker.person.fullName();
        const email = faker.helpers.slugify(nome).toLowerCase() + '@exemplo.com'
        const senha = faker.internet.password(10);

        cy.get('.ihdmxA').click();
        cy.get(':nth-child(2) > .input__default').type(email, { force: true });
        cy.get(':nth-child(3) > .input__default').type(nome, { force: true } )
        cy.get(':nth-child(4) > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type(senha, { force: true })
        cy.get(':nth-child(5) > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type(senha, { force: true })
        cy.get('#toggleAddBalance').click({ force: true });
        cy.get('.styles__ContainerFormRegister-sc-7fhc7g-0 > .style__ContainerButton-sc-1wsixal-0').click({ force: true })
        cy.get('#modalText').should('contain', 'criada com sucesso')
        cy.wait(2000);
        cy.get('#btnCloseModal').click()

         // Deve Acessar a conta recém cadastrada com dados fakes'
                
            
        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > :nth-child(1) > .input__default').type(email)
        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > .login__password > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type(senha)
        cy.get('.otUnI').click()
        cy.wait(3000); 
        cy.get('.home__ContainerLink-sc-1auj767-2').click()


        // Deve Acessar a conta fake com senha errada

        
         cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > :nth-child(1) > .input__default').type(email)
         cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > .login__password > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type("558585")
         cy.get('.otUnI').click()
         cy.get('#modalText').should('exist')
         cy.wait(2000);
         cy.get('#btnCloseModal').click() 


         // Deve Acessar a conta fake com email errado 

         cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > :nth-child(1) > .input__default').clear().type(nome)
         cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > .login__password > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').clear().type(senha)
         cy.get('.otUnI').click()
         cy.get('.pages__FormBackground-sc-1ee1f2s-2').click()
         cy.get('.kOeYBn > .input__warging').should('exist')


    });     

    

    
});