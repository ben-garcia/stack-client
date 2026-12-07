describe('Add workspace', () => {
  beforeEach(() => {
    cy.clearDB();
    cy.login().visit('/dashboard');
  });
  const workspaceName = 'new workspace';

  it('should close the modal', () => {
    cy.get('button[aria-label="Create a new Workspace"]').click();
    cy.get('[aria-modal="true"]').should('be.visible');
    cy.contains('Create a Workspace').should('be.visible');
    cy.get('button[aria-label="Close the modal"]').click();
    cy.get('[aria-modal="true"]').should('not.be.visible');
  });

  it('should successfully add workspace without opening it', () => {
    cy.get('button[aria-label="Create a new Workspace"]').click();
    cy.get('button.workspace-list__item').should('not.exist');
    cy.get('button[type="submit"]').should('be.disabled');
    cy.get('input[type="text"]').type(workspaceName);
    cy.get('button[type="submit"]').should('be.enabled').click();
    cy.should(($el: any) => {
      expect($el.find('.icon--loading')).to.have.lengthOf(1);
      expect(localStorage.getItem('currentWorkspace')).to.eq(null);
    });
    cy.get('button.workspace-list__item').should('exist');
    cy.contains('No workspace yet').should('be.visible');
    cy.contains(workspaceName).should('not.exist');
    cy.contains('Channels').should('not.exist');
    cy.get('button.channel-list__add-button').should('not.exist');
    cy.contains('Teammates').should('not.exist');
    cy.get('button.teammates-list__add-button').should('not.exist');
    cy.get('button.list__item--active').should('not.exist');
  });

  it('should successfully add workspace and open it', () => {
    cy.get('button[aria-label="Create a new Workspace"]').click();
    cy.get('button.workspace-list__item').should('not.exist');
    cy.get('button[type="submit"]').should('be.disabled');
    cy.get('input[type="text"]').type(workspaceName);
    cy.get('input[type="checkbox"]').click();
    cy.get('button[type="submit"]').click();
    cy.should(($el: any) => {
      expect($el.find('.icon--loading')).to.have.lengthOf(1);
      expect(localStorage.getItem('currentWorkspace')).to.matches(
        /(?=.*id)(?=.*createdAt)(?=.*name)(?=.*updatedAt)/
      );
    });
    cy.get('button.workspace-list__item').should('exist');

    cy.contains('No workspace yet').should('not.be.visible');
    cy.contains(workspaceName).should('be.visible');

    cy.contains('Channels').should('be.visible');
    cy.get('button[aria-label="Create a new Channel"]').should('be.visible');
    cy.get('button[aria-label="Invite People"]').should('be.visible');

    cy.contains('Teammates').should('be.visible');

    cy.get('button[aria-label="Invite People"]').should('be.visible');
    cy.get('button[aria-label="user1user1 is Active"]')
      .should('have.length', 1)
      .and('have.text', 'user1user1 (You)');
  });
});
