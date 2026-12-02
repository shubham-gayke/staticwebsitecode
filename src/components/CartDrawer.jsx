import Icon from "./Icon.jsx";
import { rupee, FREE_SHIP } from "../data.js";

export default function CartDrawer({ items, onClose, onQty }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const left = Math.max(0, FREE_SHIP - total);

  return (
    <>
      <div className="scrim" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-label="Your cart">
        <header className="drawer-head">
          <b>Your cart</b>
          <button className="chip" onClick={onClose}>Close</button>
        </header>

        <div className="lines">
          {items.length === 0 && <p className="empty">Your cart is empty. Add something from the shop.</p>}
          {items.map((i) => (
            <div className="line" key={i.id}>
              <div className="mini" style={{ background: i.tone }}><Icon name={i.icon} /></div>
              <div className="line-name">
                {i.name}
                <div className="sub">{rupee(i.price)}</div>
              </div>
              <div className="qty">
                <button onClick={() => onQty(i.id, -1)} aria-label={`Remove one ${i.name}`}>−</button>
                <span>{i.qty}</span>
                <button onClick={() => onQty(i.id, 1)} aria-label={`Add one ${i.name}`}>+</button>
              </div>
            </div>
          ))}
        </div>

        <p className="ship">{left > 0 ? `Add ${rupee(left)} more for free shipping` : "You get free shipping"}</p>
        <div className="meter"><i style={{ width: Math.min(100, (total / FREE_SHIP) * 100) + "%" }} /></div>
        <div className="total"><span>Total</span><span>{rupee(total)}</span></div>
        <button className="btn" disabled={!items.length} onClick={() => alert("This is a demo store, so checkout is not connected.")}>
          Check out
        </button>
      </aside>
    </>
  );
}
