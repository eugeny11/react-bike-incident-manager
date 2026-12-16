import { useState } from 'react';

import { Link } from 'react-router-dom';

import { useApp } from '../../data/AppContext';

const emptyForm = {
    firstName: '',
    lastName: '',
    email: '',
    approved: false
};

export function OfficerForm({
    initialValues,
    onSave,
    editing = false
}) {

    const [form, setForm] = useState({
        ...emptyForm,
        ...initialValues
    });

    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    function handleChange(event) {

        const { name, type, value, checked } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: type === 'checkbox' ? checked : value
        }));
    }

    async function handleSubmit(event) {

        event.preventDefault();

        setPending(true);
        setError('');
        setSuccess('');

        try {

            await onSave(form);

            setSuccess(
                editing
                    ? 'Employee updated successfully.'
                    : 'Employee added successfully.'
            );

            if (!editing) {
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
                        First name

                        <input
                            name="firstName"
                            value={form.firstName}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Last name

                        <input
                            name="lastName"
                            value={form.lastName}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label className="full-width">
                        Email

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            readOnly={editing}
                            required
                        />
                    </label>

                    <label className="checkbox-label full-width">

                        <input
                            type="checkbox"
                            name="approved"
                            checked={form.approved}
                            onChange={handleChange}
                            disabled={form.role === 'admin'}
                        />

                        Approved employee

                    </label>

                </div>

                <button
                    type="submit"
                    className="button button-primary"
                >
                    {pending
                        ? 'Saving...'
                        : editing
                            ? 'Save changes'
                            : 'Add employee'}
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

export function Officers() {

    const { saveOfficer } = useApp();

    return (
        <section className="panel form-panel">

            <div className="section-heading">

                <h1>Add employee</h1>

                <Link
                    to="/officers"
                    className="button button-secondary"
                >
                    Back to employees
                </Link>

            </div>

            <OfficerForm onSave={saveOfficer} />

        </section>
    );
}