import { useState } from 'react';

import { useApp } from '../../data/AppContext';

import {
    BIKE_TYPES,
    CASE_STATUSES
} from '../../data/demoData';

const emptyForm = {
    ownerFullName: '',
    licenseNumber: '',
    bikeType: '',
    color: '',
    location: '',
    date: '',
    description: '',
    status: 'new',
    officerId: '',
    resolution: ''
};

export function IncidentForm({
    initialValues,
    onSave,
    editing = false
}) {

    const { user, officers } = useApp();

    const [form, setForm] = useState({
        ...emptyForm,
        ...initialValues,
        officerId: initialValues?.officerId || ''
    });

    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const approvedOfficers = officers.filter(
        officer => officer.approved
    );

    function handleChange(event) {

        const { name, value } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSubmit(event) {

        event.preventDefault();

        setPending(true);
        setError('');
        setSuccess('');

        try {

            const result = await onSave(form);

            if (editing) {

                setSuccess('Changes saved successfully.');

            } else {

                setSuccess(
                    `Incident registered: ${result.reference}`
                );

                setForm({ ...emptyForm });
            }

        } catch (error) {

            setError(error.message);

        } finally {

            setPending(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>

            <fieldset
                className="form-fieldset"
                disabled={pending}
            >

                <div className="form-grid">

                    <label>
                        Owner full name

                        <input
                            name="ownerFullName"
                            value={form.ownerFullName}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Bicycle number

                        <input
                            name="licenseNumber"
                            value={form.licenseNumber}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Bicycle type

                        <select
                            name="bikeType"
                            value={form.bikeType}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select type</option>

                            {Object.entries(BIKE_TYPES).map(
                                ([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                )
                            )}
                        </select>
                    </label>

                    <label>
                        Color

                        <input
                            name="color"
                            value={form.color}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        Incident date

                        <input
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Location

                        <input
                            name="location"
                            value={form.location}
                            onChange={handleChange}
                        />
                    </label>

                    <label className="full-width">
                        Description

                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            rows="4"
                        />
                    </label>

                    {user && (

                        <label>
                            Responsible employee

                            <select
                                name="officerId"
                                value={form.officerId}
                                onChange={handleChange}
                            >
                                <option value="">Unassigned</option>

                                {approvedOfficers.map(officer => (

                                    <option
                                        key={officer.id}
                                        value={officer.id}
                                    >
                                        {officer.firstName} {officer.lastName}
                                    </option>

                                ))}

                            </select>
                        </label>

                    )}

                    {editing && (

                        <label>
                            Status

                            <select
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                            >
                                {Object.entries(CASE_STATUSES).map(
                                    ([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    )
                                )}
                            </select>

                        </label>

                    )}

                    {editing && form.status === 'completed' && (

                        <label className="full-width">
                            Final resolution

                            <textarea
                                name="resolution"
                                value={form.resolution}
                                onChange={handleChange}
                                rows="4"
                                required
                            />

                        </label>

                    )}

                </div>

                <button
                    type="submit"
                    className="button button-primary"
                >
                    {pending
                        ? 'Saving...'
                        : editing
                            ? 'Save changes'
                            : 'Submit report'}
                </button>

            </fieldset>

            {error && (
                <div className="message message-error" role="alert">
                    {error}
                </div>
            )}

            {success && (
                <div className="message message-success" role="status">
                    {success}
                </div>
            )}

        </form>
    );
}

export function Report() {

    const { createCase } = useApp();

    return (
        <section className="panel form-panel">

            <h1>Report an incident</h1>

            <p className="muted-text">
                Enter fictional bicycle information.
                This demonstration does not submit real theft reports.
            </p>

            <IncidentForm onSave={createCase} />

        </section>
    );
}