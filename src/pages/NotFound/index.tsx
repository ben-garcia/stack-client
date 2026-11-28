import React, { FC } from 'react';

import { Image, Text } from 'components';
import logo from 'logo.svg';
import './styles.scss';

const NotFound: FC = () => {
  return (
    <main aria-labelledby="not-found-heading" className="not-found">
      <h1 id="not-found-heading">Page not found</h1>
      <Text size="lg">{`This page isn't available.`}</Text>
      <a href="/">
        <Image src={logo} alt="Stack home" size="md" />
      </a>
    </main>
  );
};

export default NotFound;
