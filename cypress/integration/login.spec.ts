describe('Login', () => {
  const user = {
    email: 'user1@email.com',
    password: 'user1user1',
    username: 'user1',
  };

  beforeEach(() => {
    cy.clearDB();
    cy.registerUser(user).visit('/').contains('Log In').click();
  });

  it('should open Login modal with "try it now" button', () => {
    cy.visit('/');
    cy.get('.login-modal').should('not.be.visible');
    cy.contains('Try it out').click();
    cy.get('.login-modal').should('be.visible');
  });

  it('should contain test account information', () => {
    cy.contains('Test Account 1').should('be.visible');
    cy.contains('email: stackguest@stack.com').should('be.visible');
    cy.contains('password: stackguest').should('be.visible');

    cy.contains('Test Account 2').should('be.visible');
    cy.contains('email: stacktestuser@stack.com').should('be.visible');
    cy.contains('password: stacktestuser').should('be.visible');
  });

  it('should close the "Login" modal', () => {
    cy.get('.login-modal').should('be.visible');
    cy.get('button[aria-label="Close the modal"]').click();
    cy.get('.login-modal').should('not.be.visible');
  });

  it('should successfully login a user', () => {
    cy.get('input[name="email"]').type(user.email);
    cy.get('input[name="password"]').type(user.password);

    cy.get('button[type="submit"]').as('submit');
    cy.get('@submit').click();

    cy.get('.icon--loading').should('be.visible');

    cy.window()
      .its('localStorage')
      .invoke('getItem', 'user')
      .should('not.be.null')
      .then(userInLocalStorage => {
        const user = JSON.parse(userInLocalStorage as string);
        expect(user).to.be.an('object');
        expect(user).to.have.all.keys('id', 'email', 'username', 'createdAt');
      });

    cy.url().should('include', '/dashboard');
    cy.getCookie('stackSessionId').should('exist');

    cy.contains('No workspace yet').should('exist');
    cy.contains(user.username).should('exist');

    cy.get('.workspace__add-button').should('exist');
    cy.get('.channel-list').should('not.exist');
    cy.get('.teammates-list').should('not.exist');
  });

  it('should fail when user types in wrong email', () => {
    cy.get('input[name="email"]').type('invalid@email.com');
    cy.get('input[name="password"]').type(user.password);

    cy.get('button[type="submit"]').click();

    cy.contains('There is no user with that email/password combination').should(
      'be.visible'
    );
  });

  it('should fail when user types in wrong password', () => {
    cy.get('input[name="email"]').type(user.email);
    cy.get('input[name="password"]').type('invalid');

    cy.get('button[type="submit"]').click();

    cy.contains('There is no user with that email/password combination').should(
      'be.visible'
    );
  });

  describe('should display input error messages', () => {
    it('when both fields are empty', () => {
      cy.get('input[name="email"]').as('emailInput');
      cy.get('@emailInput').blur();

      cy.get('input[name="password"]').as('passwordInput');
      cy.get('@passwordInput').focus();
      cy.get('@passwordInput').blur();

      cy.get('button[type="submit"]').should('be.disabled');

      cy.contains('Email is a required field.').should('be.visible');
      cy.contains('Password is a required field.').should('be.visible');
      cy.contains('Password must be at least 6 characters long.').should(
        'be.visible'
      );
    });

    it('when both field are invalid', () => {
      cy.get('input[name="email"]').as('emailInput');
      cy.get('@emailInput').type('invalid');
      cy.get('@emailInput').blur();

      cy.get('input[name="password"]').as('passwordInput');
      cy.get('@passwordInput').type('inval');
      cy.get('@passwordInput').blur();

      cy.get('button[type="submit"]').should('be.disabled');

      cy.contains('Email must be a valid email address.').should('be.visible');
      cy.contains('Password must be at least 6 characters long.').should(
        'be.visible'
      );
    });
  });
});
