import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import MainLayout from './Layouts.jsx/MainLayout'
import AuthLayout from './Layouts.jsx/AuthLayout'
import FeedPage from './Pages/FeedPage'
import PostDetailsPage from './Pages/PostDetailsPage'
import ProfilePages from './Pages/ProfilePages'
import NotFoundpage from './Pages/NotFoundpage'
import Login from './Pages/Login'
import Register from './Pages/Register'
import ProtectedRoute from './Components/ProtectedRoute'
import AuthRoute from './Components/AuthRoute'
function App() {
  const [count, setCount] = useState(0);
const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <ProtectedRoute><FeedPage /></ProtectedRoute> },
      { path: 'post-details-page', element: <ProtectedRoute><PostDetailsPage /></ProtectedRoute> },
      { path: 'profile-pages', element: <ProtectedRoute><ProfilePages /></ProtectedRoute> },
      { path: '*', element: <NotFoundpage /> },
    ],
  },
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <AuthRoute><Login /></AuthRoute> },
      { path: 'register', element:<AuthRoute> <Register /> </AuthRoute>},
    ],
  },
]);
  return (
    <>
      
      <RouterProvider router={router} />
    </>
  )
}

export default App
