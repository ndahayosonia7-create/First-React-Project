import { useParams } from "react-router-dom";

const Product = () => {
  const { id } = useParams();

  return (
    <main className="simple-page">
      <p className="exercise-number">Question 17</p>
      <h1>Product details</h1>
      <p>
        The product ID from this page's URL is <strong>{id}</strong>.
      </p>
    </main>
  );
};

export default Product;
