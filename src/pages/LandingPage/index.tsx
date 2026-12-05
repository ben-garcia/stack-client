import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';

import logo from 'logo.svg';
import { Button, Image, Modal, Navbar, Text } from 'components';
import { RegisterPage, LoginPage } from 'pages';
import { LandingPageProps } from './types';
import './styles.scss';

const LandingPage: React.FC<LandingPageProps> = () => {
  const [registerModalIsOpen, setRegisterModalIsOpen] = useState(false);
  const [loginModalIsOpen, setLoginModalIsOpen] = useState(false);
  const history = useHistory();

  useEffect(() => {
    // check if a user exists in localStorage, if so, redirect to dashboard
    if (localStorage.getItem('user')) {
      history.replace('/dashboard');
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="landing-page">
        <Navbar ariaLabel="Primary" className="landing-page__navigation">
          <Navbar.Item>
            <a href="/">
              <Image src={logo} alt="Stack home" size="sm" />
            </a>
          </Navbar.Item>

          <Navbar.Item asActions>
            <Button
              color="transparent"
              onClick={() => setLoginModalIsOpen(true)}
            >
              Log In
            </Button>

            <Button onClick={() => setRegisterModalIsOpen(true)}>
              Register
            </Button>
          </Navbar.Item>
        </Navbar>

        <main id="main-content" tabIndex={-1}>
          <section aria-labelledby="hero-heading" className="hero">
            <div className="hero__inner">
              <h1 className="hero__heading" id="hero-heading">
                Welcome to Stack
              </h1>

              <Text className="hero__text" size="lg">
                Organize your projects
              </Text>

              <Button onClick={() => setLoginModalIsOpen(true)}>
                Try it out
              </Button>
            </div>
          </section>

          <section aria-labelledby="about-heading" className="about">
            <h2 id="about-heading" className="about__header">
              What is Stack
            </h2>

            <Text size="lg" textPosition="center">
              Stack is a miniature clone of the popular messaging platform
              <a
                className="link"
                href="https://slack.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {' Slack.'}
              </a>
            </Text>
          </section>
        </main>

        {registerModalIsOpen && (
          <Modal
            className="register-modal"
            size="sm"
            header="Create An Account"
            onClose={() => setRegisterModalIsOpen(false)}
          >
            <RegisterPage
              setRegisterModalIsOpen={setRegisterModalIsOpen}
              setLoginModalIsOpen={setLoginModalIsOpen}
            />
          </Modal>
        )}

        {loginModalIsOpen && (
          <Modal
            className="login-modal"
            size="sm"
            header="Log In"
            onClose={() => setLoginModalIsOpen(false)}
          >
            <LoginPage
              setRegisterModalIsOpen={setRegisterModalIsOpen}
              setLoginModalIsOpen={setLoginModalIsOpen}
            />
          </Modal>
        )}
      </div>
    </>
  );
};

export default LandingPage;
