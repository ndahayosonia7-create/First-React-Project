import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="site-nav">
      <NavLink className="site-brand" to="/">
        React Lab
        <span className="exercise-number">Question 18</span>
      </NavLink>
      <ul className="nav-links">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
        <li>
          <NavLink to="/blog">Blog</NavLink>
        </li>
        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>
        <li>
          <NavLink to="/memo">Memo</NavLink>
        </li>
        <li>
          <NavLink to="/forms">Forms</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
