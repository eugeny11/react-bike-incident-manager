export const CASE_STATUSES = {
    new: 'New',
    in_progress: 'In progress',
    completed: 'Completed'
};

export const BIKE_TYPES = {
    city: 'City bike',
    mountain: 'Mountain bike',
    road: 'Road bike',
    electric: 'Electric bike'
};

export const DEMO_OFFICERS = [
    {
        id: 'officer-001',
        firstName: 'Alex',
        lastName: 'Morgan',
        email: 'alex@example.com',
        role: 'admin',
        approved: true
    },
    {
        id: 'officer-002',
        firstName: 'Daniel',
        lastName: 'Reed',
        email: 'daniel@example.com',
        role: 'officer',
        approved: true
    },
    {
        id: 'officer-003',
        firstName: 'Emma',
        lastName: 'Taylor',
        email: 'emma@example.com',
        role: 'officer',
        approved: false
    }
];

export const DEMO_CASES = [
    {
        id: 'case-001',
        reference: 'BI-2026-001',
        ownerFullName: 'Oliver Wilson',
        licenseNumber: 'BIKE-1042',
        bikeType: 'city',
        color: 'Black',
        location: 'Central rental station',
        date: '2026-12-04',
        description: 'Bicycle was reported missing from the rental station.',
        status: 'new',
        officerId: null,
        resolution: '',
        createdAt: '2026-12-04T10:00:00Z',
        updatedAt: '2026-12-04T10:00:00Z'
    },
    {
        id: 'case-002',
        reference: 'BI-2026-002',
        ownerFullName: 'Sophia Miller',
        licenseNumber: 'BIKE-2085',
        bikeType: 'electric',
        color: 'Blue',
        location: 'Riverside rental station',
        date: '2026-12-06',
        description: 'Electric bicycle was not returned after the rental period.',
        status: 'in_progress',
        officerId: 'officer-002',
        resolution: '',
        createdAt: '2026-12-06T11:00:00Z',
        updatedAt: '2026-12-07T09:00:00Z'
    },
    {
        id: 'case-003',
        reference: 'BI-2026-003',
        ownerFullName: 'Lucas Brown',
        licenseNumber: 'BIKE-3071',
        bikeType: 'mountain',
        color: 'Green',
        location: 'West district',
        date: '2026-12-08',
        description: 'Bicycle was reported missing near a public parking area.',
        status: 'completed',
        officerId: 'officer-001',
        resolution: 'Bicycle recovered and returned to the rental company.',
        createdAt: '2026-12-08T14:00:00Z',
        updatedAt: '2026-12-10T08:00:00Z'
    },
    {
        id: 'case-004',
        reference: 'BI-2026-004',
        ownerFullName: 'Isabella Clark',
        licenseNumber: 'BIKE-4056',
        bikeType: 'road',
        color: 'Red',
        location: 'North rental station',
        date: '2026-12-12',
        description: 'Bicycle was reported missing by a rental service employee.',
        status: 'in_progress',
        officerId: 'officer-002',
        resolution: '',
        createdAt: '2026-12-12T12:00:00Z',
        updatedAt: '2026-12-13T10:00:00Z'
    }
];