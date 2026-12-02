const p = { fill: "none", stroke: "#0E1A3D", strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" };

const shapes = {
  bell: (<><path d="M20 66c8-6 8-18 8-26a22 22 0 0 1 44 0c0 8 0 20 8 26z" {...p} /><path d="M42 76a8 8 0 0 0 16 0" {...p} /></>),
  light: (<><rect x="14" y="34" width="44" height="32" rx="8" {...p} /><path d="M66 42l20-8M66 50h22M66 58l20 8" {...p} /></>),
  bag: (<><rect x="20" y="32" width="60" height="50" rx="10" {...p} /><path d="M36 32v-6a14 14 0 0 1 28 0v6M20 54h60" {...p} /></>),
  helmet: (<><path d="M12 64a38 34 0 0 1 76 0z" {...p} /><path d="M12 72h76M40 34l-6 30M60 34l6 30" {...p} /></>),
  lock: (<><rect x="22" y="46" width="56" height="38" rx="8" {...p} /><path d="M34 46V34a16 16 0 0 1 32 0v12" {...p} /><circle cx="50" cy="65" r="4" {...p} /></>),
  guard: (<><circle cx="50" cy="56" r="28" {...p} /><path d="M18 40a36 36 0 0 1 64 0" {...p} strokeWidth="9" /></>),
};

export default function Icon({ name }) {
  return <svg viewBox="0 0 100 100" aria-hidden="true">{shapes[name]}</svg>;
}
