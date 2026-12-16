import { Link, useParams } from 'react-router-dom';

import { useApp } from '../../data/AppContext';

import { OfficerForm } from '../Officers/Officers';

export function DetailOfficer() {

    const { itemId } = useParams();

    const { officers, cases, saveOfficer } = useApp();

    const officer = officers.find(
        item => item.id === itemId
    );

    if (!officer) {

        return (
            <section className="panel">

                <h1>Employee not found</h1>

                <Link to="/officers">
                    Return to employee management
                </Link>

            </section>
        );
    }

    const assignedCases = cases.filter(
        item => item.officerId === officer.id
    );

    return (
        <section className="panel form-panel">

            <div className="section-heading">

                <div>

                    <h1>
                        {officer.firstName} {officer.lastName}
                    </h1>

                    <p className="muted-text">
                        {officer.role === 'admin'
                            ? 'Administrator'
                            : 'Officer'}
                    </p>

                </div>

                <Link
                    to="/officers"
                    className="button button-secondary"
                >
                    Back to employees
                </Link>

            </div>

            <div className="record-meta">

                <span>
                    Assigned incidents: {assignedCases.length}
                </span>

                <span>
                    Status: {officer.approved ? 'Approved' : 'Pending'}
                </span>

            </div>

            <OfficerForm
                key={officer.id}
                initialValues={officer}
                editing
                onSave={input => saveOfficer(input, officer.id)}
            />

        </section>
    );
}