import React, { useEffect, useState } from "react";
import { fetchProducts } from "./api/data";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setStatus("loading");
        const data = await fetchProducts();
        if (!cancelled) {
          setProducts(data);
          setStatus("success");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setStatus("error");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  useEffect(() => {
    if (selected) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [selected]);

  if (status === "loading") return <div>Loading products…</div>;
  if (status === "error") return <div>Error: {error}</div>;

  return (
    <main className="container">
      <h1 className="product-header"> Browse Products</h1>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onSelect={setSelected} />
        ))}
      </div>
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
