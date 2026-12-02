import Icon from "./Icon.jsx";
import { rupee } from "../data.js";

export default function Hero({ product, onAdd }) {
  return (
    <section className="hero">
      <div>
        <h1>Gear for the ride home.</h1>
        <p>Lights, locks and bags for city riders. Ships in 2 days across India.</p>
        <a className="btn" href="#shop">Shop all gear</a>
      </div>
      <div className="feature">
        <Icon name={product.icon} />
        <b>{product.name}</b>
        <span>Our most-bought light. {rupee(product.price)}</span>
        <button className="add dark" onClick={() => onAdd(product)}>Add to cart</button>
      </div>
    </section>
  );
}
