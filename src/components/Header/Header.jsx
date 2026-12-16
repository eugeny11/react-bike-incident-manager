import { NavLink, useNavigate } from 'react-router-dom';

import { useApp } from '../../data/AppContext';

export function Header() {

    const { user, isAdmin, logout } = useApp();

    const navigate = useNavigate();

    function handleLogout() {

        logout();
        navigate('/');
    }

    return (
        <header className="app-header">

            <div className="header-inner">

                <NavLink to="/" className="brand">
                    BikeTrack
                </NavLink>

                <nav className="header-nav"
                     aria-label="Main navigation">

                    <NavLink to="/" end>
                        Home
                    </NavLink>

                    <NavLink to="/report">
                        Report incident
                    </NavLink>

                    {user && (
                        <NavLink to="/bikes">
                            Incidents
                        </NavLink>
                    )}

                    {isAdmin && (
                        <NavLink to="/officers">
                            Employees
                        </NavLink>
                    )}

                </nav>

                <div className="header-account">

                    {user ? (
                        <>
                            <div className="account-info">

                                <strong>
                                    {user.firstName} {user.lastName}
                                </strong>

                                <span>
                                    {isAdmin ? 'Administrator' : 'Officer'}
                                </span>

                            </div>

                            <button
                                type="button"
                                className="button button-secondary"
                                onClick={handleLogout}
                            >
                                Sign out
                            </button>
                        </>
                    ) : (
                        <NavLink
                            to="/signin"
                            className="button button-primary"
                        >
                            Demo sign in
                        </NavLink>
                    )}

                </div>

            </div>

        </header>
    );
}