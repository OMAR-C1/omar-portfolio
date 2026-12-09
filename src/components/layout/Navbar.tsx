const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Tecnologías", href: "#tecnologias" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-container" aria-label="Navegación principal">
        <a href="#inicio" className="navbar-logo">
          OMAR<span>.</span>
        </a>

        <div className="navbar-links">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <a href="#contacto" className="navbar-availability">
          <span className="availability-indicator" />
          Disponible para oportunidades
        </a>
      </nav>
    </header>
  );
}
