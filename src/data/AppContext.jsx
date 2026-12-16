import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState
} from 'react';

import { mockApi } from './mockApi';

const AppContext = createContext(null);

const SESSION_KEY = 'nwp-bike-session';

const emptyDashboard = {
    user: null,
    cases: [],
    officers: []
};

export function AppProvider({ children }) {

    const [dashboard, setDashboard] = useState(emptyDashboard);
    const [initializing, setInitializing] = useState(true);

    const sessionRef = useRef(null);

    const { user, cases, officers } = dashboard;

    useEffect(() => {

        let cancelled = false;

        async function restoreSession() {

            try {

                const userId = sessionStorage.getItem(SESSION_KEY);

                if (userId) {

                    const data = await mockApi.getDashboard(userId);

                    if (!cancelled) {
                        sessionRef.current = userId;
                        setDashboard(data);
                    }
                }

            } catch {

                sessionStorage.removeItem(SESSION_KEY);

            } finally {

                if (!cancelled) {
                    setInitializing(false);
                }
            }
        }

        restoreSession();

        return () => {
            cancelled = true;
        };

    }, []);

    async function refreshDashboard(userId) {

        if (!userId) return;

        const data = await mockApi.getDashboard(userId);

        if (sessionRef.current === userId) {
            setDashboard(data);
        }
    }

    async function login(userId) {

        const account = await mockApi.signIn(userId);

        const data = await mockApi.getDashboard(account.id);

        sessionStorage.setItem(SESSION_KEY, account.id);

        sessionRef.current = account.id;

        setDashboard(data);
    }

    function logout() {

        sessionRef.current = null;

        sessionStorage.removeItem(SESSION_KEY);

        setDashboard(emptyDashboard);
    }

    async function createCase(input) {

        const userId = user?.id ?? null;

        const result = await mockApi.createCase(input, userId);

        await refreshDashboard(userId);

        return result;
    }

    async function updateCase(caseId, input) {

        const userId = user?.id;

        const result = await mockApi.updateCase(
            userId,
            caseId,
            input
        );

        await refreshDashboard(userId);

        return result;
    }

    async function deleteCase(caseId) {

        const userId = user?.id;

        await mockApi.deleteCase(userId, caseId);

        await refreshDashboard(userId);
    }

    async function saveOfficer(input, officerId = null) {

        const userId = user?.id;

        await mockApi.saveOfficer(
            userId,
            input,
            officerId
        );

        await refreshDashboard(userId);
    }

    async function deleteOfficer(officerId) {

        const userId = user?.id;

        await mockApi.deleteOfficer(userId, officerId);

        await refreshDashboard(userId);
    }

    const value = {
        user,
        cases,
        officers,
        initializing,

        isAdmin: user?.role === 'admin',

        login,
        logout,
        createCase,
        updateCase,
        deleteCase,
        saveOfficer,
        deleteOfficer,

        listDemoAccounts: mockApi.listDemoAccounts
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {

    const context = useContext(AppContext);

    if (!context) {
        throw new Error(
            'useApp must be used within AppProvider.'
        );
    }

    return context;
}