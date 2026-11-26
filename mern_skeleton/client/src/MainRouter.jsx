import { useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Education from './pages/Education.jsx';
import Project from './pages/Project.jsx';
import Services from './pages/Services.jsx';
import Layout from './components/Layout.jsx';
import SignIn from './auth/SignIn.jsx';
import SignUp from './auth/SignUp.jsx';
import AdminDashboard from './admin/AdminDashboard.jsx';
import PrivateRoutes from './lib/PrivateRoutes.jsx';
import { useAuth } from './lib/useAuth.js';

const MainRouter = () => {
    const { session } = useAuth();
    const location = useLocation();
    const [guestAccess, setGuestAccess] = useState(false);
    const isAuthRoute = location.pathname === '/signin' || location.pathname === '/signup';
    const showEntry = !session && !guestAccess && !isAuthRoute;

    return (
        <div className={`app-shell${showEntry ? ' entry-active' : ''}`}>
            <div
                className={`site-content${showEntry ? ' entry-background' : ''}`}
                aria-hidden={showEntry}
                inert={showEntry}
            >
                <Layout />
                <Routes>
                    <Route exact path = "/" element={<Home />} />
                    <Route exact path = "/about" element={<About />} />
                    <Route exact path = "/education" element={<Education />} />
                    <Route exact path = "/projects" element={<Project />} />
                    <Route exact path = "/contact" element={<Contact />} />
                    <Route exact path = "/services" element={<Services />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/signup" element={<SignUp />} />
                    <Route
                        path="/admin"
                        element={
                            <PrivateRoutes role="admin">
                                <AdminDashboard />
                            </PrivateRoutes>
                        }
                    />
                </Routes>
            </div>
            {showEntry && (
                <div className="entry-overlay">
                    <section
                        className="entry-dialog"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="entry-signin-title"
                    >
                        <SignIn entry onViewAsGuest={() => setGuestAccess(true)} />
                    </section>
                </div>
            )}
        </div>
    )
}
export default MainRouter;