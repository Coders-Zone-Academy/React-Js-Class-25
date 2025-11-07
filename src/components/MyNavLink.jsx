import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./MyNavLink.module.css";

const MyNavLink = ({ name }) => {
  const myRegex = /[0-9]/g;
  const letter = name.split(" ").pop();
  const value = myRegex.test(letter);

  return (
    <NavLink
      to={`${value ? letter : name.toLowerCase().split(" ").join("")}`}
      className={({ isActive, isPending }) =>
        isActive ? styles.active : isPending ? styles.pending : styles.inactive
      }
    >
      {name}
    </NavLink>
  );
};

export default MyNavLink;
