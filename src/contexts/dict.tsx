"use client";

import { createContext, ReactNode, useContext } from "react";

interface values {
  dict?: any;
  lang: string;
}

interface Props extends values {
  children: ReactNode;
}

const DictionaryContext = createContext({});

export const DictProvider = ({ children, dict, lang }: Props) => (
  <DictionaryContext.Provider value={{ dict, lang }}>
    {children}
  </DictionaryContext.Provider>
);

export const useDict = () => useContext(DictionaryContext) as values;
