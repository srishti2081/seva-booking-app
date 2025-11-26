import React, { useState } from "react";
import { Link } from "react-router-dom";
import UserSlider from "../UserSlider/UserSlider";
import styles from "./Navbar.module.css";
import logo from "../../assets/logo.jpg";   // <-- Correct import

export default function Navbar() {
  const [openSlider, setOpenSlider] = useState(false);

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.logo}>
          <Link to="/" className={styles.logoLink}>
            <img src={logo} alt="Logo" className={styles.logoImg} />
            Seva Booking
          </Link>
        </div>

        <div className={styles.links}>
          <Link to="/" className={styles.link}>Home</Link>
          <Link to="/cart" className={styles.link}>Cart</Link>

          <button
            className={styles.userButton}
            onClick={() => setOpenSlider(true)}
          >
            User
          </button>
        </div>
      </nav>

      {openSlider && <UserSlider onClose={() => setOpenSlider(false)} />}
    </>
  );
}