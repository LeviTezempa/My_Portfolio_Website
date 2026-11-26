
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { signOut as signOutRequest } from '../lib/api.js';
import { useAuth } from '../lib/useAuth.js';

export default function Layout() {
    const { session, signOut } = useAuth();
    const [signOutError, setSignOutError] = useState('');

    const handleSignOut = async () => {
        setSignOutError('');
        const error = await signOut(signOutRequest);
        if (error) {
            setSignOutError(`Signed out locally, but the server could not clear its cookie: ${error.message}`);
        }
    };

    return (
        <>
            <header className="site-header">
                <Link className="brand" to="/" aria-label="Levi's Tech home">
                    <img src="/logo.png" alt="" />
                    <span>LEVI'S <b>TECH</b></span>
                </Link>
                <nav className="site-nav" aria-label="Main navigation">
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/education">Education</Link>
                    <Link to="/projects">Projects</Link>
                    <Link to="/services">Services</Link>
                    {session?.user.role === 'admin' && <Link to="/admin">Admin</Link>}
                    {!session ? (
                        <>
                            <Link to="/signin">Sign in</Link>
                            <Link to="/signup">Register</Link>
                        </>
                    ) : (
                        <button className="header-auth-button" type="button" onClick={handleSignOut}>
                            Sign out
                        </button>
                    )}
                </nav>
            </header>
            {signOutError && <p className="form-feedback error header-feedback" role="alert">{signOutError}</p>}
        </>
    );
}