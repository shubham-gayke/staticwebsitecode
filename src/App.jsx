import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Shop from "./components/Shop.jsx";
import Perks from "./components/Perks.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import { PRODUCTS } from "./data.js";

export default function App() {
  const [cart, setCart] = useState([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const count = cart.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 1600);
    return () => clearTimeout(t);
  }, [toast]);

  const add = (p) => {
    setCart((c) =>
      c.some((i) => i.id === p.id)
        ? c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { ...p, qty: 1 }]
    );
    setToast(`${p.name} added to cart`);
  };

  const changeQty = (id, d) =>
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0));

  return (
    <>
      <div className="wrap">
        <Header count={count} onOpenCart={() => setOpen(true)} />
        <Hero product={PRODUCTS[1]} onAdd={add} />
        <Shop onAdd={add} />
        <Perks />
        <footer>© 2026 Spoke &amp; Co. A demo store.</footer>
      </div>
      {open && <CartDrawer items={cart} onClose={() => setOpen(false)} onQty={changeQty} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
