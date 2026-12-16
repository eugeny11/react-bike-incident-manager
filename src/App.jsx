import {
    Routes,
    Route,
    Navigate,
    Outlet,
    Link
} from 'react-router-dom';

import { AppProvider, useApp } from './data/AppContext';

import { Header } from './components/Header/Header';
import { Main } from './components/Main/Main';
import { SignIn } from './components/SignIn/SignIn';
import { Report } from './components/Report/Report';
import { Bikes } from './components/Bikes/Bikes';
import { Detail } from './components/Detail/Detail';
import { Officers } from './components/Officers/Officers';
import { OfficersList } from './components/OfficersList/OfficersList';
import { DetailOfficer } from './components/DetailOfficer/DetailOfficer';

function RequireAccess({ adminOnly = false }) {

    const { user, isAdmin } = useApp();

    if (!user) {
        return <Navigate to="/signin" replace />;
    }

    if (adminOnly && !isAdmin) {

        return (
            <section className="panel">

                <h1>Access denied</h1>

                <p>
                    Administrator access is required
                    to view this page.
                </p>

                <Link to="/bikes">
                    Return to incident register
                </Link>

            </section>
        );
    }

    return <Outlet />;
}

function AppLayout() {

    const { initializing } = useApp();

    if (initializing) {

        return (
            <div className="loading-screen">
                Loading workspace...
            </div>
        );
    }

    return (
        <div className="app-shell">

            <Header />

            <main className="app-main">

                <Routes>

                    {/* Public routes */}

                    <Route path="/" element={<Main />} />

                    <Route path="/signin" element={<SignIn />} />

                    <Route path="/report" element={<Report />} />

                    {/* Employee routes */}

                    <Route element={<RequireAccess />}>

                        <Route
                            path="/bikes"
                            element={<Bikes />}
                        />

                        <Route
                            path="/bikes/:itemId"
                            element={<Detail />}
                        />

                    </Route>

                    {/* Administrator routes */}

                    <Route element={<RequireAccess adminOnly />}>

                        <Route
                            path="/officers"
                            element={<OfficersList />}
                        />

                        <Route
                            path="/officers/new"
                            element={<Officers />}
                        />

                        <Route
                            path="/officers/:itemId"
                            element={<DetailOfficer />}
                        />

                    </Route>

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />

                </Routes>

            </main>

            <footer className="app-footer">

                Nemeton Web Portals — Frontend portfolio demonstration.

                All records are fictional.

            </footer>

        </div>
    );
}

export default function App() {

    return (
        <AppProvider>
            <AppLayout />
        </AppProvider>
    );
}