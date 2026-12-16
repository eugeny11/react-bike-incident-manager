import { Link } from 'react-router-dom';

import { useApp } from '../../data/AppContext';

export function Main() {

    const { user, cases, isAdmin } = useApp();

    const statistics = [
        {
            label: 'Total incidents',
            value: cases.length
        },
        {
            label: 'New',
            value: cases.filter(item => item.status === 'new').length
        },
        {
            label: 'In progress',
            value: cases.filter(item => item.status === 'in_progress').length
        },
        {
            label: 'Completed',
            value: cases.filter(item => item.status === 'completed').length
        }
    ];

    return (
        <>
            <section className="hero-panel">

                <h1>Bike Theft Incident Manager</h1>

                <p>
                    Report missing bicycles, manage incidents,
                    assign employees and track case resolution
                    through a centralized workspace.
                </p>

                <div className="button-group">

                    <Link
                        to="/report"
                        className="button button-primary"
                    >
                        Report an incident
                    </Link>

                    <Link
                        to={user ? '/bikes' : '/signin'}
                        className="button button-secondary"
                    >
                        {user ? 'Open incident register' : 'Explore demo'}
                    </Link>

                </div>

            </section>

            {user && (

                <section className="stats-grid">

                    {statistics.map(item => (

                        <article
                            key={item.label}
                            className="stat-card"
                        >
                            <span>{item.label}</span>

                            <strong>{item.value}</strong>

                        </article>

                    ))}

                </section>

            )}

            <section className="feature-grid">

                <article className="panel">

                    <h2>Incident reporting</h2>

                    <p>
                        Create reports with bicycle details,
                        location and incident description.
                    </p>

                    <Link to="/report">Create a report</Link>

                </article>

                <article className="panel">

                    <h2>Case management</h2>

                    <p>
                        Track incident status, assign responsible
                        employees and document resolutions.
                    </p>

                    <Link to={user ? '/bikes' : '/signin'}>
                        Open incident register
                    </Link>

                </article>

                <article className="panel">

                    <h2>Employee management</h2>

                    <p>
                        Manage employee records, approval
                        status and administrative permissions.
                    </p>

                    {isAdmin ? (
                        <Link to="/officers">Manage employees</Link>
                    ) : (
                        <span className="muted-text">
                            Administrator access required
                        </span>
                    )}

                </article>

            </section>

        </>
    );
}