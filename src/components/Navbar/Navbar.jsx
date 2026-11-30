import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav">
      <h2 className="nav__title">Desarrolladora</h2>
      <ul className="nav__links">
        <li className="nav__link">Home</li>
        <li className="nav__link">Acerca de mi </li>
        <li className="nav__link">Proyectos</li>
        <li className="nav__link">Contactar</li>
      </ul>
    </nav>
  );
}
