import React, { createContext, useState } from 'react';

export const CountContext = createContext();

export default function ContextProvider({ children }) {
  const [count, setCount] = useState(0);

  return (
    <CountContext.Provider value={{ count, setCount }}>
      {children}
    </CountContext.Provider>
  );
}
