describe('Add direct message', () => {
  beforeEach(() => {
    cy.clearDB();
    cy.login().addWorkspace({ name: 'CypressTest' }).visit('/dashboard');
  });

  it('should successfully add a direct message', () => {
    cy.get('button[aria-selected="false"]').click();

    cy.get('[aria-label="Channel messages"]').should('not.exist');
    cy.get('textarea').as('textarea').type('direct message{enter}');
    cy.get('[aria-label="Channel messages"]').should('have.lengthOf', 1);
    cy.contains('direct message').should('exist');
  });
});
