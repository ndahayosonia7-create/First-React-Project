import React from "react";
import { Outlet } from "react-router-dom";

const Blog = () => {
  return (
    <div>
      <h1>Main Blog page</h1>
      <article>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe mollitia
        eligendi soluta? Tempore culpa consequatur molestiae corporis soluta
        voluptatem est aperiam, non praesentium nam ratione corrupti
        perferendis, minima, odio dolores.
      </article>
      <hr />
      <a href="/blog/">Blog 1</a>&nbsp;
      <a href="/blog/blog2">Blog 2</a>&nbsp;
      <a href="/blog/blog3">Blog 3</a>
      <hr />
      <Outlet />
    </div>
  );
};

export const Blog1 = () => {
  return (
    <div>
      <h3>Blog 1 page</h3>

      <article>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rerum sed
        quam, esse expedita consequatur laborum! Facere asperiores, beatae
        quaerat saepe nemo deserunt, aliquam repellendus, natus iure aspernatur
        fuga debitis hic?
      </article>
    </div>
  );
};

export const Blog2 = () => {
  return (
    <div>
      <h3>Blog 2 page</h3>

      <article>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rerum sed
        quam, esse expedita consequatur laborum! Facere asperiores, beatae
        quaerat saepe nemo deserunt, aliquam repellendus, natus iure aspernatur
        fuga debitis hic?
      </article>
    </div>
  );
};
export const Blog3 = () => {
  return (
    <div>
      <h3>Blog 3 page</h3>

      <article>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rerum sed
        quam, esse expedita consequatur laborum! Facere asperiores, beatae
        quaerat saepe nemo deserunt, aliquam repellendus, natus iure aspernatur
        fuga debitis hic?
      </article>
    </div>
  );
};

export default Blog;
