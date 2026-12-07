describe('Add channel', () => {
  beforeEach(() => {
    cy.clearDB();
    cy.login().addWorkspace({ name: 'CypressTest' }).visit('/dashboard');
  });
  const channel = {
    name: 'channel 1',
    description: 'testing test',
  };

  it('should close the modal', () => {
    cy.get('button[aria-label="Create a new Channel"]').click();
    cy.get('[aria-modal="true"]').should('be.visible');
    cy.contains('Create a Channel').should('be.visible');
    cy.get('button[aria-label="Close the modal"]').click();
    cy.get('[aria-modal="true"]').should('not.be.visible');
  });

  it('should successfully add channel', () => {
    cy.get('button[aria-label="Create a new Channel"]').click();

    cy.get('button[type="submit"]').should('be.disabled');
    cy.get('input[name="name"]').type(channel.name);

    cy.get('button[type="submit"]').should('be.disabled');
    cy.get('input[name="description"]').type(channel.description);
    cy.get('button[type="submit"]').click();

    cy.get('.icon--loading').should('have.length', 1);

    cy.window().should(win => {
      const currentChannel = win.localStorage.getItem('currentChannel');
      expect(currentChannel).to.be.a('string');

      const channelData = JSON.parse(currentChannel!);
      expect(channelData).to.include.all.keys(
        'id',
        'createdAt',
        'name',
        'description',
        'topic',
        'private',
        'updatedAt'
      );
    });

    cy.get('button[aria-label="channel 1, public channel"]').should(
      'have.length',
      1
    );
    cy.contains(channel.name).should('be.visible');
    cy.contains(channel.description).should('be.visible');
    cy.get('button[title="View member list"]').should('have.text', 1);
    cy.contains('Add a topic').should('be.visible');
    cy.contains('Details').should('be.visible');
  });
});
