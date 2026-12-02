export default function Header({ count, onOpenCart }) {
  return (
    <header className="site-header">
      <div className="logo"><span>Spoke</span>&amp; Co.</div>
      <button className="cartbtn" onClick={onOpenCart}>Cart ({count})</button>
    </header>
  );
}
