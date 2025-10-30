import React, { useEffect, useState } from "react";
import Loader from "./Loader";

const ProductSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!searchTerm) {
      setProducts([]);
      return;
    }
    const timer = setTimeout(() => {
      fetchProducts(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchProducts = async (query) => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(
        `https://dummyjson.com/products/search?q=${query}`
      );
      const data = await response.json();

      if (data.products.length === 0) {
        setError("No products found.");
        setProducts([]);
      } else {
        setProducts(data.products);
      }
    } catch (err) {
      setError("Failed to fetch products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCart = (product) => {
    if (cart.find((item) => item.id === product.id)) {
      setCart(cart.filter((item) => item.id !== product.id));
    } else {
      setCart([...cart, product]);
    }
  };

  const isInCart = (id) => cart.some((item) => item.id === id);

  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <div style={{ position: "relative", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search for products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "10px 40px 10px 15px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
        {loading && (
          <div style={{ position: "absolute", right: "10px", top: "8px" }}>
            <Loader />
          </div>
        )}
      </div>

      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      <div>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <img
                src={product.thumbnail}
                alt={product.title}
                width="60"
                height="60"
                style={{ borderRadius: "10px", objectFit: "cover" }}
              />
              <div>
                <h3 style={{ margin: 0 }}>{product.title}</h3>
                <p style={{ margin: "5px 0" }}>${product.price}</p>
              </div>
            </div>
            <button
              onClick={() => handleCart(product)}
              style={{
                padding: "8px 15px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                backgroundColor: isInCart(product.id) ? "#ff4d4d" : "#4d79ff",
                color: "white",
              }}
            >
              {isInCart(product.id) ? "Remove" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSearch;
