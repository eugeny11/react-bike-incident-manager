import {
    DEMO_OFFICERS,
    DEMO_CASES,
    CASE_STATUSES,
    BIKE_TYPES
} from './demoData';

const STORAGE_KEY = 'nwp-bike-incidents-v1';

const delay = () => new Promise(
    resolve => setTimeout(resolve, 250)
);

function readDatabase() {

    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
        try {
            const data = JSON.parse(stored);

            if (
                Array.isArray(data.cases) &&
                Array.isArray(data.officers) &&
                Number.isInteger(data.nextCaseNumber)
            ) {
                return data;
            }
        } catch {
            // Restore demo data if stored data is invalid.
        }
    }

    return {
        cases: structuredClone(DEMO_CASES),
        officers: structuredClone(DEMO_OFFICERS),
        nextCaseNumber: 5
    };
}

function saveDatabase(database) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(database)
    );
}

function requireOfficer(database, userId, adminOnly = false) {

    const user = database.officers.find(
        officer => officer.id === userId && officer.approved
    );

    if (!user) {
        throw new Error('Access denied.');
    }

    if (adminOnly && user.role !== 'admin') {
        throw new Error('Administrator access required.');
    }

    return user;
}

function validateCase(input) {

    const ownerFullName = String(
        input.ownerFullName ?? ''
    ).trim();

    const licenseNumber = String(
        input.licenseNumber ?? ''
    ).trim();

    const bikeType = input.bikeType;

    if (!ownerFullName || !licenseNumber) {
        throw new Error(
            'Owner name and bicycle number are required.'
        );
    }

    if (!Object.hasOwn(BIKE_TYPES, bikeType)) {
        throw new Error('Select a valid bicycle type.');
    }

    if (
        !input.date ||
        !/^\d{4}-\d{2}-\d{2}$/.test(input.date) ||
        Number.isNaN(Date.parse(input.date))
    ) {
        throw new Error('Select a valid incident date.');
    }

    return {
        ownerFullName,
        licenseNumber,
        bikeType,
        date: input.date,
        color: String(input.color ?? '').trim(),
        location: String(input.location ?? '').trim(),
        description: String(input.description ?? '').trim()
    };
}

function validateAssignment(database, officerId) {

    if (!officerId) {
        return null;
    }

    const officer = database.officers.find(
        item => item.id === officerId && item.approved
    );

    if (!officer) {
        throw new Error(
            'Only approved employees can be assigned.'
        );
    }

    return officer.id;
}

export const mockApi = {

    async listDemoAccounts() {

        await delay();

        return readDatabase().officers
            .filter(officer => officer.approved)
            .map(({ id, firstName, lastName, role }) => ({
                id,
                firstName,
                lastName,
                role
            }));
    },

    async signIn(userId) {

        await delay();

        return requireOfficer(readDatabase(), userId);
    },

    async getDashboard(userId) {

        await delay();

        const database = readDatabase();

        const user = requireOfficer(database, userId);

        return {
            user,
            cases: database.cases,
            officers: database.officers
        };
    },

    async createCase(input, userId = null) {

        await delay();

        const database = readDatabase();

        const data = validateCase(input);

        if (userId) {
            requireOfficer(database, userId);
        }

        const now = new Date().toISOString();

        const reference = `BI-${new Date().getFullYear()}-${
            String(database.nextCaseNumber).padStart(3, '0')
        }`;

        const incident = {
            ...data,
            id: crypto.randomUUID(),
            reference,
            status: 'new',
            officerId: userId
                ? validateAssignment(database, input.officerId)
                : null,
            resolution: '',
            createdAt: now,
            updatedAt: now
        };

        database.nextCaseNumber += 1;

        database.cases.unshift(incident);

        saveDatabase(database);

        return {
            id: incident.id,
            reference: incident.reference
        };
    },

    async updateCase(userId, caseId, input) {

        await delay();

        const database = readDatabase();

        requireOfficer(database, userId);

        const incident = database.cases.find(
            item => item.id === caseId
        );

        if (!incident) {
            throw new Error('Incident not found.');
        }

        const data = validateCase(input);

        const status = input.status;

        if (!Object.hasOwn(CASE_STATUSES, status)) {
            throw new Error('Invalid incident status.');
        }

        const resolution = String(
            input.resolution ?? ''
        ).trim();

        if (status === 'completed' && !resolution) {
            throw new Error(
                'A resolution is required to complete the incident.'
            );
        }

        Object.assign(incident, {
            ...data,
            status,
            officerId: validateAssignment(
                database,
                input.officerId
            ),
            resolution: status === 'completed'
                ? resolution
                : '',
            updatedAt: new Date().toISOString()
        });

        saveDatabase(database);

        return incident;
    },

    async deleteCase(userId, caseId) {

        await delay();

        const database = readDatabase();

        requireOfficer(database, userId, true);

        database.cases = database.cases.filter(
            item => item.id !== caseId
        );

        saveDatabase(database);
    },

    async saveOfficer(userId, input, officerId = null) {

        await delay();

        const database = readDatabase();

        requireOfficer(database, userId, true);

        const firstName = String(input.firstName ?? '').trim();
        const lastName = String(input.lastName ?? '').trim();

        if (!firstName || !lastName) {
            throw new Error('First and last names are required.');
        }

        if (officerId) {

            const officer = database.officers.find(
                item => item.id === officerId
            );

            if (!officer) {
                throw new Error('Employee not found.');
            }

            const approved = officer.role === 'admin'
                ? true
                : Boolean(input.approved);

            const hasCases = database.cases.some(
                item => item.officerId === officerId
            );

            if (!approved && hasCases) {
                throw new Error(
                    'Reassign employee incidents before revoking approval.'
                );
            }

            Object.assign(officer, {
                firstName,
                lastName,
                approved
            });

        } else {

            const email = String(
                input.email ?? ''
            ).trim().toLowerCase();

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                throw new Error('Enter a valid email address.');
            }

            if (database.officers.some(
                officer => officer.email === email
            )) {
                throw new Error('Email already exists.');
            }

            database.officers.push({
                id: crypto.randomUUID(),
                firstName,
                lastName,
                email,
                role: 'officer',
                approved: Boolean(input.approved)
            });
        }

        saveDatabase(database);
    },

    async deleteOfficer(userId, officerId) {

        await delay();

        const database = readDatabase();

        requireOfficer(database, userId, true);

        const officer = database.officers.find(
            item => item.id === officerId
        );

        if (!officer || officer.role === 'admin') {
            throw new Error('This employee cannot be removed.');
        }

        if (database.cases.some(
            item => item.officerId === officerId
        )) {
            throw new Error(
                'Reassign employee incidents before removal.'
            );
        }

        database.officers = database.officers.filter(
            item => item.id !== officerId
        );

        saveDatabase(database);
    }
};