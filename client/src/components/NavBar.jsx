
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ReadingListContext } from "../context/ReadingListContext";

function Navbar() {
  const { readingList } = useContext(ReadingListContext);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Library Management
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/space-booking">
          Book a Space
        </Link>

        <Link to="/login">
          Login
        </Link>

        <Link to="/register">
          Register
        </Link>

        <Link to="/reading-list">
          Reading List ({readingList.length})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
