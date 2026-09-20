
import { Link } from 'react-router-dom';

export default function Layout() {
    return (
        <header className="site-header">
            <Link className="brand" to="/" aria-label="Levi's Tech home">
                <img src="/logo.png" alt="" />
                <span>LEVI&apos;S <b>TECH</b></span>
            </Link>
            {/* These links keep all six portfolio pages available from every route. */}
            <nav className="site-nav" aria-label="Main navigation">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/education">Education</Link>
                <Link to="/projects">Projects</Link>
                <Link to="/services">Services</Link>
            </nav>
            <Link className="header-contact" to="/contact">
                Let&apos;s talk <span aria-hidden="true">↗</span>
            </Link>
        </header>
    );
}