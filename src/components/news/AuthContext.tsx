import { createContext, useContext } from 'react';
export const AuthorIdentity = createContext(false);
export const useAuthorIdentity = () => useContext(AuthorIdentity);