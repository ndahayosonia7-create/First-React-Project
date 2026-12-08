import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Navbar from "./components/Navbar";
import Blog, { Blog1, Blog2, Blog3 } from "./Pages/Blog";
import Product from "./Pages/product";
import Container from "./memo/Container";
import Forms from "./forms/Forms";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="page-content">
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
          <Route path="/memo" element={<Container />} />
          <Route path="/forms" element={<Forms />} />
          <Route
            path="*"
            element={
              <main className="simple-page">
                <p className="exercise-number">Question 19</p>
                <h1>Page not found</h1>
              </main>
            }
          />
        </Routes>
      </div>

      <footer>Footer</footer>
    </>
  );
};

export default App;
