describe('Logout', () => {
  beforeEach(() => {
    cy.clearDB();
    cy.login().visit('/');
  });

  it('should successfully logout', () => {
    cy.url().should('include', '/dashboard');

    cy.get('button[aria-expanded="false"]').click();

    cy.should(() => {
      expect(localStorage.getItem('currentChannel')).to.eq(null);
      expect(localStorage.getItem('currentTeammate')).to.eq(null);
      expect(localStorage.getItem('currentWorkspace')).to.eq(null);
      // expect(localStorage.getItem('user')).to.eq(null);
    });

    // cy.url().should('eq', 'http://localhost:3000/');
  });
});
