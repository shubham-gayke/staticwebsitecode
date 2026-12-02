import { useState } from "react";
import ProductCard from "./ProductCard.jsx";
import { PRODUCTS, CATEGORIES } from "../data.js";

export default function Shop({ onAdd }) {
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);

  return (
    <section id="shop">
      <h2>Shop</h2>
      <div className="bar" role="group" aria-label="Filter by category">
        {CATEGORIES.map((c) => (
          <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {shown.map((p) => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
      </div>
    </section>
  );
}
