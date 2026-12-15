// import { useCart } from "./11-12-2026/context/CartContext";

import { useCart } from "../context/CartContext";

function ProductList() {
  const { dispatch } = useCart();

  const products = [
    { id: 1, name: "Laptop", price: 60000 },
    { id: 2, name: "Mobile", price: 30000 },
    { id: 3, name: "Headphones", price: 2000 },
    { id: 4, name: "Keyboard", price: 1500 }
  ];

  function addProduct(product) {
    dispatch({
      type: "ADD_TO_CART",
      payload: product
    });
  }

  return (
    <div>
      <h2>Available Products</h2>

      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <h3>{product.name}</h3>

          <p>Price: ₹{product.price}</p>

          <button onClick={() => addProduct(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;