import { useState } from 'react';

import { Link } from 'react-router-dom';

import { useApp } from '../../data/AppContext';

export function OfficersList() {

    const { officers, deleteOfficer } = useApp();

    const [pendingId, setPendingId] = useState(null);
    const [error, setError] = useState('');

    async function handleDelete(officer) {

        if (!window.confirm(
            `Remove ${officer.firstName} ${officer.lastName}?`
        )) {
            return;
        }

        setPendingId(officer.id);
        setError('');

        try {

            await deleteOfficer(officer.id);

        } catch (error) {

            setError(error.message);

        } finally {

            setPendingId(null);
        }
    }

    return (
        <section className="panel">

            <div className="section-heading">

                <div>

                    <h1>Employee management</h1>

                    <p className="muted-text">
                        {officers.length} registered employees
                    </p>

                </div>

                <Link
                    to="/officers/new"
                    className="button button-primary"
                >
                    Add employee
                </Link>

            </div>

            {error && (
                <div className="message message-error" role="alert">
                    {error}
                </div>
            )}

            <div className="table-wrapper">

                <table>

                    <thead>
                        <tr>
                            <th>Employee</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Approval</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {officers.map(officer => (

                            <tr key={officer.id}>

                                <td>
                                    {officer.firstName} {officer.lastName}
                                </td>

                                <td>{officer.email}</td>

                                <td>
                                    {officer.role === 'admin'
                                        ? 'Administrator'
                                        : 'Officer'}
                                </td>

                                <td>

                                    <span className={`status ${
                                        officer.approved
                                            ? 'status-completed'
                                            : 'status-new'
                                    }`}>
                                        {officer.approved
                                            ? 'Approved'
                                            : 'Pending approval'}
                                    </span>

                                </td>

                                <td>

                                    <div className="table-actions">

                                        <Link
                                            to={`/officers/${officer.id}`}
                                            className="button button-secondary"
                                        >
                                            Edit
                                        </Link>

                                        {officer.role !== 'admin' && (

                                            <button
                                                type="button"
                                                className="button button-danger"
                                                disabled={pendingId !== null}
                                                onClick={() => handleDelete(officer)}
                                            >
                                                {pendingId === officer.id
                                                    ? 'Removing...'
                                                    : 'Remove'}
                                            </button>

                                        )}

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </section>
    );
}