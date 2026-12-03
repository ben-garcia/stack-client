import React from 'react';

export interface LoginPageProps {
  setRegisterModalIsOpen: (value: React.SetStateAction<boolean>) => void;
  setLoginModalIsOpen: (value: React.SetStateAction<boolean>) => void;
  modalId?: string;
}

export type User = {
  email: string;
  password: string;
};
