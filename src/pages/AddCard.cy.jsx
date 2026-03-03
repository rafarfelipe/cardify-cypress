import React from 'react'
import AddCard from './AddCard'

describe('<AddCard />', () => {

  const myCard = {
    number: '4242424242424242',
    holderName: 'Arthur Morgan',
    expirationDate: '12/35',
    cvv: '123',
    bank: 'c6bank'
  }

  beforeEach(() => {
    cy.viewport(1440, 900)
    cy.mount(<AddCard />)
  })
  it('Exibe erros quando os campos não são informados', () => {
    cy.submitCardForm()

    const alerts = [
      'Número do cartão é obrigatório',
      'Nome do titular é obrigatório',
      'Data de expiração é obrigatória',
      'CVV é obrigatório',
      'Selecione um banco'
    ]

    alerts.forEach((alert) => {
      cy.alertErrorHaveText(alert)
    })
  })

  it('Deve cadastrar um novo cartão de crédito', () => {
    cy.fillCardForm(myCard)

    cy.intercept('POST', 'http://wallet.cardfify.dev/api/cards', (req) => {
      req.reply({
        statusCode: 201,
        body: myCard
      })
    }).as('addCard')

    cy.submitCardForm()

    cy.wait('@addCard')
  })

  it('Valida o nome do titular com menos de 2 caracteres', () => {
    cy.fillCardForm({ ...myCard, holderName: 'A' })
    cy.submitCardForm()

    cy.alertErrorHaveText('Nome deve ter pelo menos 2 caracteres')
  })

  it('Valida data de expiração inválida', () => {
    cy.fillCardForm({ ...myCard, expirationDate: '13/35' })
    cy.submitCardForm()

    cy.alertErrorHaveText('Data de expiração inválida ou vencida')
  })

  it('Valida cvv com menos de 3 dígitos ', () => {
    cy.fillCardForm({ ...myCard, cvv: '1' })
    cy.submitCardForm()

    cy.alertErrorHaveText('CVV deve ter 3 ou 4 dígitos')
  })
})
