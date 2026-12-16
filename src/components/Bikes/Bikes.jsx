import { useState } from 'react';

import { Link } from 'react-router-dom';

import { useApp } from '../../data/AppContext';

import { CASE_STATUSES } from '../../data/demoData';

export function Bikes() {

    const { cases, officers, isAdmin, deleteCase } = useApp();

    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('all');
    const [pendingId, setPendingId] = useState(null);
    const [error, setError] = useState('');

    const filteredCases = cases.filter(item => {

        const searchValue = search.trim().toLowerCase();

        const matchesSearch = [
            item.reference,
            item.ownerFullName,
            item.licenseNumber,
            item.location
        ].some(value =>
            String(value ?? '').toLowerCase().includes(searchValue)
        );

        const matchesStatus =
            status === 'all' || item.status === status;

        return matchesSearch && matchesStatus;
    });

    function getOfficerName(officerId) {

        const officer = officers.find(
            item => item.id === officerId
        );

        return officer
            ? `${officer.firstName} ${officer.lastName}`
            : 'Unassigned';
    }

    async function handleDelete(incident) {

        if (!window.confirm(`Delete ${incident.reference}?`)) {
            return;
        }

        setPendingId(incident.id);
        setError('');

        try {

            await deleteCase(incident.id);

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
                    <h1>Incident register</h1>

                    <p className="muted-text">
                        {filteredCases.length} of {cases.length} incidents
                    </p>
                </div>

                <Link
                    to="/report"
                    className="button button-primary"
                >
                    New incident
                </Link>

            </div>

            <div className="toolbar">

                <input
                    type="search"
                    placeholder="Search incidents..."
                    aria-label="Search incidents"
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                />

                <select
                    aria-label="Filter by status"
                    value={status}
                    onChange={event => setStatus(event.target.value)}
                >
                    <option value="all">All statuses</option>

                    {Object.entries(CASE_STATUSES).map(
                        ([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        )
                    )}

                </select>

                <button
                    type="button"
                    className="button button-secondary"
                    onClick={() => {
                        setSearch('');
                        setStatus('all');
                    }}
                >
                    Reset filters
                </button>

            </div>

            {error && (
                <div className="message message-error" role="alert">
                    {error}
                </div>
            )}

            {filteredCases.length ? (

                <div className="table-wrapper">

                    <table>

                        <thead>
                            <tr>
                                <th>Reference</th>
                                <th>Owner</th>
                                <th>Bicycle</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Employee</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredCases.map(incident => (

                                <tr key={incident.id}>

                                    <td>{incident.reference}</td>
                                    <td>{incident.ownerFullName}</td>
                                    <td>{incident.licenseNumber}</td>
                                    <td>{incident.date}</td>

                                    <td>
                                        <span className={`status status-${incident.status}`}>
                                            {CASE_STATUSES[incident.status]}
                                        </span>
                                    </td>

                                    <td>
                                        {getOfficerName(incident.officerId)}
                                    </td>

                                    <td>

                                        <div className="table-actions">

                                            <Link
                                                to={`/bikes/${incident.id}`}
                                                className="button button-secondary"
                                            >
                                                Details
                                            </Link>

                                            {isAdmin && (

                                                <button
                                                    type="button"
                                                    className="button button-danger"
                                                    disabled={pendingId !== null}
                                                    onClick={() => handleDelete(incident)}
                                                >
                                                    {pendingId === incident.id
                                                        ? 'Deleting...'
                                                        : 'Delete'}
                                                </button>

                                            )}

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            ) : (

                <div className="empty-state">
                    No incidents found.
                </div>

            )}

        </section>
    );
}