const API_URL = 'http://localhost:8080/api';

export interface User {
    id?: number;
    name: string;
    email: string;
    position: string;
    hasPaid?: boolean;
}

export interface Workout {
    id: number;
    day: string;
    activity: string;
    type: string;
    completed: boolean;
}

export const api = {
    createUser: async (user: User) => {
        try {
            const response = await fetch(`${API_URL}/users`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(user),
            });
            return await response.json();
        } catch (error) {
            console.error("Error creating user:", error);
            return null;
        }
    },

    getUserWorkouts: async (userId: number) => {
        try {
            const response = await fetch(`${API_URL}/users/${userId}/workouts`);
            if (!response.ok) throw new Error('Failed to fetch workouts');
            return await response.json();
        } catch (error) {
            console.error("Error fetching workouts:", error);
            return [];
        }
    },

    getUserByEmail: async (email: string) => {
        try {
            const response = await fetch(`${API_URL}/users/email/${encodeURIComponent(email)}`);
            if (!response.ok) {
                if (response.status === 404) return null;
                throw new Error('Failed to fetch user');
            }
            return await response.json();
        } catch (error) {
            console.error("Error fetching user by email:", error);
            return null;
        }
    },

    register: async (email: string, password: string, name: string, position: string) => {
        try {
            const response = await fetch(`${API_URL}/users/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, name, position }),
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Registration failed');
            }

            return await response.json();
        } catch (error) {
            console.error("Error registering user:", error);
            throw error;
        }
    },

    login: async (email: string, password: string) => {
        try {
            const response = await fetch(`${API_URL}/users/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Login failed');
            }

            return await response.json();
        } catch (error) {
            console.error("Error logging in:", error);
            throw error;
        }
    },

    markAsPaid: async (userId: number) => {
        try {
            const response = await fetch(`${API_URL}/users/${userId}/payment`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
            });

            if (!response.ok) {
                throw new Error('Failed to mark as paid');
            }

            return await response.json();
        } catch (error) {
            console.error("Error marking user as paid:", error);
            throw error;
        }
    }
};
