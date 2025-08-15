import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { CreateCounter } from '../Context/APPContext.jsx';

export default function AuthRoute({ children }) {
  const { isloading } = useContext(CreateCounter);

  return !isloading ? children : <Navigate to="/" replace />;
}
