import { Link } from "react-router-dom";
import "./home-shapes.css";

// One simple shape for each project, in that project's color.
const shapes = [
  {
    slug: "icotyde",
    name: "ICOTYDE",
    shape: "pill",
    art: (
      <g transform="rotate(-45 50 50)">
        <path d="M50 28H26a22 22 0 0 0 0 44h24z" fill="#a0a7ff" />
        <path d="M50 28h24a22 22 0 0 1 0 44H50z" fill="#dccff6" />
      </g>
    ),
  },
  {
    slug: "aar-construction",
    name: "AAR Construction",
    shape: "house",
    art: (
      <>
        <path d="M50 8 92 44v48H8V44z" fill="#ffcc00" />
        <path d="M39 92V64h22v28z" fill="#0e1216" />
      </>
    ),
  },
  {
    slug: "tremfya-unmet-need",
    name: "TREMFYA",
    shape: "bone",
    art: (
      <g transform="rotate(40 50 50)" fill="#ff9cb3">
        <path d="M18 39h64v22H18z" />
        <circle cx="16" cy="36" r="15" />
        <circle cx="16" cy="64" r="15" />
        <circle cx="84" cy="36" r="15" />
        <circle cx="84" cy="64" r="15" />
      </g>
    ),
  },
  {
    slug: "infusion-locator",
    name: "Infusion locator",
    shape: "pin",
    art: (
      <>
        <path d="M50 94S84 64 84 40a34 34 0 1 0-68 0c0 24 34 54 34 54z" fill="#0075b0" />
        <circle cx="50" cy="40" r="13" fill="#fff" />
      </>
    ),
  },
  {
    slug: "secure-file-transfer",
    name: "Secure file transfer",
    shape: "file",
    art: (
      <>
        <path d="M17 8h42l24 24v60H17z" fill="#ffd6bf" />
        <path d="M59 8v24h24z" fill="#ff9d66" />
      </>
    ),
  },
  {
    slug: "gaming-gear",
    name: "Gaming gear app",
    shape: "controller",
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

/** Small shapes beside the Home headline. Each one shows its project's name on hover and opens the project. */
export function HomeShapes() {
  return (
    <nav className="home-shapes" aria-label="Projects by shape">
      {shapes.map(({ slug, name, shape, art }, index) => (
        <Link className={`home-shape is-${shape}`} key={slug} to={`/work/${slug}`} style={{ "--shape-index": index }}>
          <svg viewBox="0 0 100 100" aria-hidden="true">{art}</svg>
          <span>{name}</span>
        </Link>
      ))}
    </nav>
  );
}
