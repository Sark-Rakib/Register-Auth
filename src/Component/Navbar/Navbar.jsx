import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="flex gap-4 justify-center m-4">
      <NavLink
        to="home"
        className={({ isActive }) =>
          isActive ? "text-green-400 underline" : ""
        }
      >
        Home
      </NavLink>
      <NavLink
        to="register"
        className={({ isActive }) =>
          isActive ? "text-green-400 underline" : ""
        }
      >
        Register
      </NavLink>
      <NavLink
        to="login"
        className={({ isActive }) =>
          isActive ? "text-green-400 underline" : ""
        }
      >
        LogIn
      </NavLink>
    </div>
  );
};

export default Navbar;
