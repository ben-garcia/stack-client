describe('Register', () => {
  beforeEach(() => {
    cy.clearDB();
    cy.visit('/').contains('Register').click();
  });

  const user = {
    email: 'user1@email.com',
    password: 'user1user1',
    username: 'user1user1',
  };

  describe('error messages', () => {
    describe('email', () => {
      it('should show "required" message', () => {
        cy.get('input[name="email"]').as('emailInput');
        cy.get('@emailInput').focus();
        cy.get('@emailInput').blur();

        cy.contains('Email is a required field.').should('be.visible');
      });

      it('should show "valid email" message', () => {
        cy.get('input[name="email"]').as('emailInput');
        cy.get('@emailInput').type('invalid');
        cy.get('@emailInput').blur();

        cy.contains('Email must be a valid email address.').should(
          'be.visible'
        );
      });
    });

    describe('username', () => {
      it('should show "required" messages', () => {
        cy.get('input[name="username"]').as('usernameInput');
        cy.get('@usernameInput').focus();
        cy.get('@usernameInput').blur();

        cy.contains('Username is a required field.').should('be.visible');
        cy.contains('Username must be at least 6 characters long.').should(
          'be.visible'
        );
      });
    });

    describe('password', () => {
      it('should show "required" messages', () => {
        cy.get('input[name="password"]').as('passwordInput');
        cy.get('@passwordInput').focus();
        cy.get('@passwordInput').blur();

        cy.contains('Password is a required field').should('be.visible');
        cy.contains('Password must be at least 6 characters long.').should(
          'be.visible'
        );
      });
    });
  });

  it('should close the "Register" modal', () => {
    cy.get('.register-modal').should('be.visible');
    cy.get('button[aria-label="Close the modal"]').click();
    cy.get('.register-modal').should('not.be.visible');
  });

  it('should successfully register a user', () => {
    const submitButton = 'button[type="submit"]';
    cy.get(submitButton).should('be.disabled');
    cy.get('input[name="email"]').type(user.email);
    cy.get(submitButton).should('be.disabled');

    cy.get('input[name="username"]').type(user.username);
    cy.get(submitButton).should('be.disabled');

    cy.get('input[name="password"]').type(user.password);
    cy.get(submitButton).should('be.enabled');

    cy.get(submitButton).click();
  });

  describe('fails', () => {
    beforeEach(() => {
      (cy as any).registerUser(user);
    });

    it('should fail when user types in duplicate email', () => {
      cy.get('input[name="email"]').type(user.email);
      cy.get('input[name="username"]').type('user1234');
      cy.get('input[name="password"]').type('bestpassword');
      cy.get('button[type="submit"]').click();

      cy.contains('User with that email already exists').should('be.visible');
    });

    it('should fail when user types in duplicate username', () => {
      cy.get('input[name="email"]').type('test@emai.com');
      cy.get('input[name="username"]').type(user.username);
      cy.get('input[name="password"]').type('bestpassword');
      cy.get('button[type="submit"]').click();

      cy.contains('User with that username already exists').should(
        'be.visible'
      );
    });

    it('should fail when user types in duplicate email and username', () => {
      cy.get('input[name="email"]').type(user.email);
      cy.get('input[name="username"]').type(user.username);
      cy.get('input[name="password"]').type('bestpassword');
      cy.get('button[type="submit"]').click();

      cy.contains('User with that email already exists').should('be.visible');
      cy.contains('User with that username already exists').should(
        'be.visible'
      );
    });
  });
});
