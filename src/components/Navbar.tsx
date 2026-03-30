import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-light mb-4">
      <div className="container">
        <Link className="navbar-brand" href="/">Mini Almacen</Link>

        <div>
          <a className="nav-link" href="/productos">Productos</a>
          <a className="nav-link" href="/admin">Admin</a>
        </div>
      </div>
    </nav>
  );
}