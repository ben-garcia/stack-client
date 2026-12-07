describe('Add member', () => {
  const member = {
    email: 'user2@email.com',
    username: 'user2user2',
    password: 'user2user2',
  };
  const channel = {
    name: 'channel name',
    description: 'channel description',
  };
  beforeEach(() => {
    (cy as any).clearDB();
    (cy as any).login();
    (cy as any).addWorkspace({ name: 'CypressTest' });
    (cy as any).registerUser(member);
    (cy as any).addChannel(channel);
    (cy as any).addTeammate(member.username);
    cy.visit('/dashboard');
  });

  it('should successfully add member', () => {
    // Set the channel as active.
    cy.contains(member.username).click();
    cy.contains(channel.name).click();

    cy.get('button[aria-label="View members list"]')
      .as('memberCount')
      .should('have.text', 1);
    cy.contains('Add people').click();
    cy.get('button[type="submit"]').should('be.disabled');
    cy.get('[aria-modal="true"]')
      .as('modal')
      .contains('user1user1')
      .should('not.exist');
    cy.get('@modal').contains(member.username).should('exist').click();
    cy.get('button[type="submit"]').should('be.enabled').click();
    cy.get('button.teammate-list__item')
      .contains(member.username)
      .should('be.visible');
    cy.get('@memberCount').should('have.text', 2);
  });

  it('should successfully add member(via channel details)', () => {
    // Set the channel as active.
    cy.contains(member.username).click();
    cy.contains(channel.name).click();

    cy.get('button[aria-label="Show channel details"]').click();
    cy.get('button[aria-label="View members list"]')
      .as('memberCount')
      .should('have.text', 1);
    cy.get(`button[aria-label="Add people to #${channel.name}"]`).click();
    cy.get('button[type="submit"]').should('be.disabled');

    cy.get('[aria-modal="true"]')
      .as('modal')
      .contains('user1user1')
      .should('not.exist');
    cy.get('@modal').contains(member.username).should('exist').click();
    cy.get('button[type="submit"]').should('be.enabled').click();
    cy.get('button.teammate-list__item')
      .contains(member.username)
      .should('be.visible');
    cy.get('@memberCount').should('have.text', 2);
  });
});
