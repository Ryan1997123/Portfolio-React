import "./home-shapes.css";

// One simple shape for each project, in that project's color.
const shapes = [
  {
    name: "pill", // ICOTYDE
    art: (
      <g transform="rotate(-45 50 50)">
        <path d="M50 28H26a22 22 0 0 0 0 44h24z" fill="#a0a7ff" />
        <path d="M50 28h24a22 22 0 0 1 0 44H50z" fill="#dccff6" />
      </g>
    ),
  },
  {
    name: "house", // AAR Construction
    art: (
      <>
        <path d="M50 8 92 44v48H8V44z" fill="#ffcc00" />
        <path d="M39 92V64h22v28z" fill="#0e1216" />
      </>
    ),
  },
  {
    name: "joint", // TREMFYA
    art: (
      <g transform="rotate(38 50 50)">
        <path className="home-shape-bone" d="M38-4h24v22a23 23 0 1 1-24 0z" fill="#ff9cb3" />
        <path d="M17 49h6a29 29 0 0 0 54 0h6v10c0 16-12 20-18 26v19H35V85c-6-6-18-10-18-26z" fill="#ffc9d5" />
      </g>
    ),
  },
  {
    name: "pin", // Infusion locator
    art: (
      <>
        <path d="M50 94S84 64 84 40a34 34 0 1 0-68 0c0 24 34 54 34 54z" fill="#0075b0" />
        <circle cx="50" cy="40" r="13" fill="#fff" />
      </>
    ),
  },
  {
    name: "file", // Secure File Transfer
    art: (
      <>
        <path d="M17 8h42l24 24v60H17z" fill="#ffd6bf" />
        <path d="M59 8v24h24z" fill="#ff9d66" />
      </>
    ),
  },
  {
    name: "controller", // Gaming gear
    art: (
      <>
        <path d="M28 24h44c13 0 20 10 22 24l4 20c2 12-12 18-20 9l-9-11H31l-9 11c-8 9-22 3-20-9l4-20c2-14 9-24 22-24z" fill="#7de8cd" />
        <path d="M28 34h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="#0e1216" />
        <circle cx="66" cy="51" r="5" fill="#0e1216" />
        <circle cx="76" cy="40" r="5" fill="#0e1216" />
      </>
    ),
  },
];

/** Small shapes beside the Home headline. They pop in one by one, and move when you hover them. */
export function HomeShapes() {
  return (
    <div className="home-shapes" aria-hidden="true">
      {shapes.map(({ name, art }, index) => (
        <span className={`home-shape is-${name}`} key={name} style={{ "--shape-index": index }}>
          <svg viewBox="0 0 100 100">{art}</svg>
        </span>
      ))}
    </div>
  );
}
