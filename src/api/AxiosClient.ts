import axios from "axios";

export type ErrorResponse = {
    message: string,
    status: number,
    errorCode: string,
    details?: Record<string, string>
};

export const client = axios.create({
    baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api/',
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
    },
    timeout: 2000,
    validateStatus(status) {
        return true;
    },
});