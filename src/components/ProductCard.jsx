import Icon from "./Icon.jsx";
import { rupee } from "../data.js";

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="card">
      <div className="thumb" style={{ background: product.tone }}>
        <Icon name={product.icon} />
      </div>
      <div className="info">
        <h3>{product.name}</h3>
        <p>{product.desc}</p>
        <div className="row">
          <span className="price">{rupee(product.price)}</span>
          <button className="add" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to cart`}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
