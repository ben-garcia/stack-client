describe('Change channel description', () => {
  beforeEach(() => {
    cy.clearDB();
    cy.login().addWorkspace({ name: 'CypressTest' });
  });

  it('should change channel description', () => {
    cy.addChannel({
      name: 'channel 1',
      description: 'old description',
      private: false,
    }).visit('/dashboard');

    const newDescription = 'new description';

    cy.get('button[aria-label="Edit channel description"]').click();
    cy.get('textarea.form__textarea')
      .as('textarea')
      .should('have.text', 'old description');
    cy.get('@textarea').clear({ force: true });
    cy.get('@textarea').type(newDescription);
    cy.get('@textarea').should('have.text', newDescription);
    cy.get('button[type="submit"]').click();
    cy.should(() => {
      const currentChannel = JSON.parse(
        localStorage.getItem('currentChannel') as string
      );
      expect(currentChannel.description).to.eq(newDescription);
    });
    cy.get('.channel-view__description').should('have.text', newDescription);
  });

  it('should change channel description via channel details', () => {
    cy.addChannel({
      name: 'channel 1',
      description: 'old description',
      private: false,
    }).visit('/dashboard');

    const newDescription = 'new description';

    cy.get('button[aria-label="Show channel details"]').click();
    cy.get('button[id="about-accordion-button"]').click();

    cy.get(
      'button.channel-details__edit-button[aria-label="Edit channel description"]'
    ).click();
    cy.get('textarea.form__textarea')
      .as('textarea')
      .should('have.text', 'old description');
    cy.get('@textarea').clear();
    cy.get('@textarea').type(newDescription);
    cy.get('@textarea').should('have.text', newDescription);
    cy.get('button[type="submit"]').click();
    cy.should(() => {
      const currentChannel = JSON.parse(
        localStorage.getItem('currentChannel') as string
      );
      expect(currentChannel.description).to.eq(newDescription);
    });
    cy.get('.channel-view__description').should('have.text', newDescription);
  });
});
