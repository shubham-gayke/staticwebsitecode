export const FREE_SHIP = 2999;
export const CATEGORIES = ["All", "Lights & bells", "Carry", "Protection"];
export const rupee = (n) => "₹" + n.toLocaleString("en-IN");

export const PRODUCTS = [
  { id: 1, name: "Chirp Bell", cat: "Lights & bells", price: 499, tone: "#FFD83D", desc: "Loud, clear ring that cuts through traffic.", icon: "bell" },
  { id: 2, name: "Beam 400 Front Light", cat: "Lights & bells", price: 1799, tone: "#BFE3FF", desc: "400 lumens, USB-C, 6 hours on high.", icon: "light" },
  { id: 3, name: "Blink Rear Light", cat: "Lights & bells", price: 899, tone: "#FFB8C6", desc: "Visible from 500 m. Clips to seatpost or bag.", icon: "light" },
  { id: 4, name: "Carrier Pannier 20L", cat: "Carry", price: 3499, tone: "#C9F2D0", desc: "Waterproof roll-top with a laptop sleeve.", icon: "bag" },
  { id: 5, name: "Frame Pouch", cat: "Carry", price: 1199, tone: "#FFD83D", desc: "Holds a phone, keys and a spare tube.", icon: "bag" },
  { id: 6, name: "Cityline Helmet", cat: "Protection", price: 2799, tone: "#BFE3FF", desc: "Light, ventilated, with a rear LED clip.", icon: "helmet" },
  { id: 7, name: "Bulldog U-Lock", cat: "Protection", price: 2299, tone: "#FFB8C6", desc: "Hardened steel shackle with 2 keys.", icon: "lock" },
  { id: 8, name: "Wet-Weather Mudguards", cat: "Protection", price: 1499, tone: "#C9F2D0", desc: "Keeps your back dry. Fits 26–29 inch wheels.", icon: "guard" },
];
