import React from "react";
import { useParams } from "react-router-dom";

const Product = () => {
  const { id } = useParams();
  return (
    <div>
      <h3>Product page </h3>
      <h1>{id}</h1>
    </div>
  );
};

export default Product;
