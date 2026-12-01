import React from "react";

const Navbar = () => {
  // const
  return (
    <nav>
      <h1>Socket.</h1>
      <ul>
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/About">About</a>
        </li>
        <li>
          <a href="/blog">Blog</a>
        </li>
        <li>
          <a href="/Contact">Contact</a>
        </li>
      </ul>
      {/* <button>
        <i className="fa-solid fa-moon"></i>
        {}
        <i className="fa-solid fa-sun"></i>
      </button> */}
    </nav>
  );
};

export default Navbar;
