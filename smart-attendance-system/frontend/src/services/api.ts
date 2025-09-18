import axios from 'axios';

const API_URL = 'http://localhost:8000/api'; // Adjust the URL as needed

export const checkIn = async (userId: string) => {
    try {
        const response = await axios.post(`${API_URL}/attendance/checkin`, { userId });
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

export const getAttendanceReport = async (date: string) => {
    try {
        const response = await axios.get(`${API_URL}/attendance/report`, { params: { date } });
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

export const login = async (username: string, password: string) => {
    try {
        const response = await axios.post(`${API_URL}/auth/login`, { username, password });
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};