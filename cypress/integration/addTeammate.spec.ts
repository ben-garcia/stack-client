describe('Add teammate', () => {
  const teammate = {
    email: 'user2@email.com',
    username: 'user2user2',
    password: 'user2user2',
  };
  beforeEach(() => {
    cy.clearDB();
    cy.login()
      .addWorkspace({ name: 'CypressTest' })
      .registerUser(teammate)
      .visit('/dashboard');
  });

  it('should successfully add teammate', () => {
    cy.get('button[aria-label="Invite People"]').click();
    cy.get('input[name="username-1"]').type(teammate.username);
    cy.get('button[type="submit"]').click();

    cy.contains('user1user1 (You)').should('be.visible');
    cy.contains(teammate.username).as('teammate').should('be.visible');

    cy.get('@teammate').click();
    cy.get('@teammate').should('have.attr', 'aria-selected', 'true');

    cy.window().should(win => {
      const currentTeammate = win.localStorage.getItem('currentTeammate');
      expect(currentTeammate).to.be.a('string');

      const teammateData = JSON.parse(currentTeammate!);
      expect(teammateData).to.include.all.keys('id', 'username');
    });

    cy.get('.teammate-view__username').should('have.text', teammate.username);
  });
});
