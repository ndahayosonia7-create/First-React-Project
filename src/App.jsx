import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Navbar from "./components/Navbar";
import Blog, { Blog1, Blog2, Blog3 } from "./Pages/Blog";
import Product from "./Pages/product";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />}>
          <Route index element={<Blog1 />} />
          <Route path="blog2" element={<Blog2 />} />
          <Route path="blog3" element={<Blog3 />} />
        </Route>
        <Route path="/product/:id" element={<Product />} />

        <Route path="*" element={<h2>Page not found</h2>} />
      </Routes>
    </>
  );
};

export default App;
