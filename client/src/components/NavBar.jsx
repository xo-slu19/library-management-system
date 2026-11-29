

import React from "react";
import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

const Navbar = () => {
  const { readingListCount } = useReadingList();

  const isLoggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar">
      <h2>
        <Link to="/">Library Management System</Link>
      </h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <span>
          Reading List ({readingListCount})
        </span>

        {isLoggedIn ? (
          <>
            <Link to="/space-booking">Book a Space</Link>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
