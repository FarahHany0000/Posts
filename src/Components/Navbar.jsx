import React, { useContext } from 'react';
import { Navbar as HeroNav, NavbarBrand, NavbarContent, NavbarItem } from "@heroui/react";
import { NavLink, useNavigate } from 'react-router-dom';
import { CreateCounter } from '../Context/APPContext.jsx';

export default function AppNavbar() {
  const { isloading, setisloading } = useContext(CreateCounter);
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem('token');
    setisloading(false);
    navigate('/login', { replace: true });
  }

  return (
    <HeroNav>
      <NavbarBrand>
        <p className="font-bold text-inherit text-2xl">Link Posts</p>
      </NavbarBrand>

      <NavbarContent justify="end">
        {isloading ? (
          <NavbarItem className="text-blue-700 text-2xl cursor-pointer" onClick={logout}>
            Logout
          </NavbarItem>
        ) : (
          <>
            <NavbarItem>
              <NavLink to="/register" className="text-blue-700 text-2xl">
                Sign Up
              </NavLink>
            </NavbarItem>
            <NavbarItem>
              <NavLink to="/login" className="text-blue-700 text-2xl">
                Sign In
              </NavLink>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
    </HeroNav>
  );
}
