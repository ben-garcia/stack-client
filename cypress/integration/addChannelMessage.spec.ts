describe('Add channel message', () => {
  const channel = {
    name: 'channel name',
    description: 'channel description',
    private: false,
  };
  beforeEach(() => {
    cy.clearDB();
    cy.login()
      .addWorkspace({ name: 'CypressTest' })
      .addChannel(channel)
      .visit('/dashboard');
  });

  it('should successfully add a channel message', () => {
    cy.get('[aria-label="Channel messages"]').should('not.exist');
    cy.get('textarea').as('textarea').type('channel message{enter}');
    cy.get('[aria-label="Channel messages"]').should('have.lengthOf', 1);
    cy.contains('channel message').should('exist');
  });
});
