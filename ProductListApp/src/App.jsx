import React, { useState, useMemo, useCallback } from "react";
import ProductList from "./ProductList";

const productsData = Array.from({ length: 10000 }, (_, i) => ({
  id: i,
  name: `Product ${i}`,
  price: i + 1,
}));

function App() {
  const [counter, setCounter] = useState(0);
  const [products] = useState(productsData);

  // ✅ useMemo: expensive calculation only runs when products change
  const totalPrice = useMemo(() => {
    console.log("Recalculating total price...");
    return products.reduce((sum, product) => sum + product.price, 0);
  }, [products]);

  // ✅ useCallback: function reference stays stable
  const handleProductSelect = useCallback((product) => {
    console.log("Selected product:", product);
  }, []);

  return (
    <div>
      <h1>Total Price: ${totalPrice}</h1>

      <button onClick={() => setCounter(counter + 1)}>
        Counter: {counter}
      </button>

      <ProductList
        products={products}
        onProductSelect={handleProductSelect}
      />
    </div>
  );
}

export default App;
