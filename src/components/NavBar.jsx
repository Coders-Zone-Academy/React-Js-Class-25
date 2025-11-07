import React from "react";
import { NavLink } from "react-router-dom";
import style from "./NavBar.module.css";
import MyNavLink from "./MyNavLink";
import { useNavigate, useLocation } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className={style.mainContainer}>
      <h1>🌟 react app</h1>
      <div className={style.secondaryContainer}>
        {pathname === "/" && (
          <button type="button" onClick={() => navigate("/home")}>
            Start
          </button>
        )}
        {pathname !== "/" && (
          <div className={style.secondaryContainer}>
            <button type="button">
              <MyNavLink name="Home" />
            </button>
            <button type="button">
              <MyNavLink name="About" />
            </button>
            <button type="button">
              <MyNavLink name="Users" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavBar;
