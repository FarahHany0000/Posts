import React, { createContext, useState } from 'react';


export const CreateCounter = createContext();

export default function APPContextProvider({ children }) {
  const [isloading, setisloading] = useState(localStorage.getItem('token') !== null);

  return (
    <CreateCounter.Provider value={{ isloading, setisloading }}>
      {children}
    </CreateCounter.Provider>
  );
}
