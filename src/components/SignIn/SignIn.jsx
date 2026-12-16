import { useEffect, useState } from 'react';

import { Navigate } from 'react-router-dom';

import { useApp } from '../../data/AppContext';

export function SignIn() {

    const { user, login, listDemoAccounts } = useApp();

    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pendingId, setPendingId] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {

        let cancelled = false;

        async function loadAccounts() {

            try {

                const result = await listDemoAccounts();

                if (!cancelled) {
                    setAccounts(result);
                }

            } catch (error) {

                if (!cancelled) {
                    setError(error.message);
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadAccounts();

        return () => {
            cancelled = true;
        };

    }, [listDemoAccounts]);

    async function handleLogin(accountId) {

        setPendingId(accountId);
        setError('');

        try {

            await login(accountId);

        } catch (error) {

            setError(error.message);

        } finally {

            setPendingId(null);
        }
    }

    if (user) {
        return <Navigate to="/bikes" replace />;
    }

    return (
        <section className="panel signin-panel">

            <h1>Demo sign in</h1>

            <p className="muted-text">
                Select an approved demonstration account
                to explore employee or administrator functionality.
            </p>

            {loading && <p>Loading accounts...</p>}

            {error && (
                <div className="message message-error" role="alert">
                    {error}
                </div>
            )}

            <div className="account-list">

                {accounts.map(account => (

                    <button

                        key={account.id}
                        type="button"
                        className="account-card"
                        disabled={pendingId !== null}

                        onClick={() => handleLogin(account.id)}
                    >

                        <strong>
                            {account.firstName} {account.lastName}
                        </strong>

                        <span>
                            {account.role === 'admin'
                                ? 'Administrator'
                                : 'Officer'}
                        </span>

                        <span className="account-action">

                            {pendingId === account.id
                                ? 'Signing in...'
                                : 'Continue'}

                        </span>

                    </button>

                ))}

            </div>

            <p className="muted-text">
                This is a portfolio demonstration.
                No real authentication or passwords are required.
            </p>

        </section>
    );
}