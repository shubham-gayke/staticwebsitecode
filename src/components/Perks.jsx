import { rupee, FREE_SHIP } from "../data.js";

export default function Perks() {
  return (
    <section className="perks">
      <div><b>Free shipping</b><p>On orders above {rupee(FREE_SHIP)}.</p></div>
      <div><b>30-day returns</b><p>Unused gear goes back, no questions.</p></div>
      <div><b>2-year warranty</b><p>On every light, lock and bag.</p></div>
    </section>
  );
}
