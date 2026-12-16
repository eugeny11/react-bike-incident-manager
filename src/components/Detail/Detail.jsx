import { Link, useParams } from 'react-router-dom';

import { useApp } from '../../data/AppContext';

import { CASE_STATUSES } from '../../data/demoData';

import { IncidentForm } from '../Report/Report';

export function Detail() {

    const { itemId } = useParams();

    const { cases, updateCase } = useApp();

    const incident = cases.find(
        item => item.id === itemId
    );

    function formatTimestamp(value) {

        return new Date(value).toLocaleString('en-GB');
    }

    if (!incident) {

        return (
            <section className="panel">

                <h1>Incident not found</h1>

                <Link to="/bikes">
                    Return to incident register
                </Link>

            </section>
        );
    }

    return (
        <section className="panel form-panel">

            <div className="section-heading">

                <div>

                    <h1>{incident.reference}</h1>

                    <span className={`status status-${incident.status}`}>
                        {CASE_STATUSES[incident.status]}
                    </span>

                </div>

                <Link
                    to="/bikes"
                    className="button button-secondary"
                >
                    Back to incidents
                </Link>

            </div>

            <div className="record-meta">

                <span>
                    Created: {formatTimestamp(incident.createdAt)}
                </span>

                <span>
                    Updated: {formatTimestamp(incident.updatedAt)}
                </span>

            </div>

            <IncidentForm
                key={incident.id}
                initialValues={incident}
                editing
                onSave={input => updateCase(incident.id, input)}
            />

        </section>
    );
}