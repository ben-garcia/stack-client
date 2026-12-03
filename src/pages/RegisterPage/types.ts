import React from 'react';

export interface RegisterPageProps {
  setRegisterModalIsOpen: (value: React.SetStateAction<boolean>) => void;
  setLoginModalIsOpen: (value: React.SetStateAction<boolean>) => void;
  modalId?: string;
}

// using type fixes the following:
// Diagnostics:
// 1. Type 'User' does not satisfy the constraint 'Record<string, string>'.
//      Index signature for type 'string' is missing in type 'User'. [2344]
//  NOTE: In TypeScript, interface definitions do not automatically satisfy
//        Record<string, string> (unlike type aliases or types with an explicit
//        index signature).
export type User = {
  email: string;
  username: string;
  password: string;
};

export interface UserErrors {
  email: string[];
  username: string[];
  password: string[];
  response: string[];
}
