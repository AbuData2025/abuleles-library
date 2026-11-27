import { useState } from "react";
import { BookOpen, Menu, X } from "lucide-react";

const links = [
  { href: "#welcome", label: "Home" },
  { href: "#discover", label: "Discover" },
  { href: "#about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <a href="#welcome" className="brand">
        <span className="brand-icon">
          <BookOpen size={22} />
        </span>
        <span>
          <strong>ABULELE'S LIBRARY</strong>
          <small>A PERSONAL KNOWLEDGE SPACE</small>
        </span>
      </a>

      <nav className="nav-links" aria-label="Main">
        {links.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
      </nav>

      <button
        className="menu-button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <nav className="mobile-menu" aria-label="Mobile">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
