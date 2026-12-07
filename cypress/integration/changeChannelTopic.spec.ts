describe('Change channel topic', () => {
  beforeEach(() => {
    cy.clearDB();
    cy.login().addWorkspace({ name: 'CypressTest' });
  });

  it('should change channel topic', () => {
    cy.addChannel({
      name: 'channel 1',
      description: 'testing test',
      private: false,
    }).visit('/dashboard');

    const newTopic = 'new topic';

    cy.get('button[aria-label="Edit channel topic"]').click();
    cy.get('textarea.form__textarea').as('textarea').should('have.text', '');
    cy.get('@textarea').type(newTopic);
    cy.get('@textarea').should('have.text', newTopic);
    cy.get('button[type="submit"]').click();
    cy.should(() => {
      const currentChannel = JSON.parse(
        localStorage.getItem('currentChannel') as string
      );
      expect(currentChannel.topic).to.eq(newTopic);
    });
    cy.get('.channel-info__topic').should('have.text', newTopic);
  });

  it('should change channel topic via channel details', () => {
    cy.addChannel({
      name: 'channel 1',
      description: 'testing test',
      private: false,
    }).visit('/dashboard');

    const newTopic = 'new topic';

    cy.get('button[aria-label="Show channel details"]').click();
    cy.get('button[id="about-accordion-button"]').click();
    cy.get(
      'button.channel-details__edit-button[aria-label="Edit channel topic"]'
    ).click();
    cy.get('textarea.form__textarea').as('textarea').should('have.text', '');
    cy.get('@textarea').type(newTopic);
    cy.get('@textarea').should('have.text', newTopic);
    cy.get('button[type="submit"]').click();
    cy.should(() => {
      const currentChannel = JSON.parse(
        localStorage.getItem('currentChannel') as string
      );
      expect(currentChannel.topic).to.eq(newTopic);
    });
    cy.get('.channel-info__topic').should('have.text', newTopic);
  });
});
