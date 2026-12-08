import { NavLink, Outlet } from "react-router-dom";

const Blog = () => {
  return (
    <main className="simple-page blog-page">
      <p className="exercise-number">Question 20</p>
      <h1>Blog</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
        malesuada, sapien at tincidunt consequat, neque augue tincidunt erat.
      </p>
      <nav className="blog-navigation" aria-label="Blog topics">
        <NavLink to="/blog" end>
          Blog 1
        </NavLink>
        <NavLink to="/blog/blog2">Blog 2</NavLink>
        <NavLink to="/blog/blog3">Blog 3</NavLink>
      </nav>
      <article className="blog-entry">
        <Outlet />
      </article>
    </main>
  );
};

export const Blog1 = () => (
  <>
    <h2>Blog 1</h2>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  </>
);

export const Blog2 = () => (
  <>
    <h2>Blog 2</h2>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  </>
);

export const Blog3 = () => (
  <>
    <h2>Blog 3</h2>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  </>
);

export default Blog;
