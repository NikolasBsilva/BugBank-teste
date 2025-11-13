/// <reference types="cypress"/>


describe('Testes de Login', () => {
    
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

         //Deve Logar com Sucesso

        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > :nth-child(1) > .input__default').type("nikolasQA@gmail.com")
        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > .login__password > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').type('Teste123,@')
        cy.get('.otUnI').click()
        cy.wait(3000)
        cy.get('.home__ContainerLink-sc-1auj767-2').click()

        //Deve Logar com senha errada 

        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > :nth-child(1) > .input__default').clear().type("nikolasQA@gmail.com")
        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > .login__password > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').clear().type('Teste123@')
        cy.get('.otUnI').click()
        cy.get('#modalText').should('exist')
        cy.wait(3000)
        cy.get('#btnCloseModal').click()


        //Deve Logar  com email errado
        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > :nth-child(1) > .input__default').clear().type("nikolasA@gmail.com")
        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > .login__password > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').clear().type('Teste123,@')
        cy.get('.otUnI').click()
        cy.get('#modalText').should('exist')
        cy.wait(3000)
        cy.get('#btnCloseModal').click()

        //Deve Acessar com email sem @

        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > :nth-child(1) > .input__default').clear().type("nikolasQAgmail.com")
        cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > .login__password > .style__ContainerFieldInput-sc-s3e9ea-0 > .input__default').clear().type('Teste123,@')
        cy.get('.otUnI').click()
        cy.wait(6000)
        cy.get('.kOeYBn > .input__warging').should('exist')
    })

       
    
});

        