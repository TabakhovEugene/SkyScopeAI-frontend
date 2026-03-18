import axios from 'axios';


export interface AuthResponse {
    access: string;
    refresh: string;
}

const API_URL = '/api/';

const $api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});


$api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const register = async (userData: any) => {
    const response = await axios.post<AuthResponse>(API_URL + 'register/', userData);
    if (response.data.access) {
        localStorage.setItem('access_token', response.data.access);
        localStorage.setItem('refresh_token', response.data.refresh);
        localStorage.setItem('username', userData.username);
    }
    return { ...response.data, username: userData.username };
};

const login = async (userData: any) => {
    const response = await axios.post<AuthResponse>(API_URL + 'login/', userData);
    if (response.data.access) {
        localStorage.setItem('access_token', response.data.access);
        localStorage.setItem('refresh_token', response.data.refresh);
        localStorage.setItem('username', userData.username);
    }
    return { ...response.data, username: userData.username };
};

const logout = async () => {
    const refreshToken = localStorage.getItem('refresh_token');
    try {
        await $api.post('logout/', { refresh: refreshToken });
    } catch (error) {
        console.error("Logout error", error);
    } finally {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('username');
    }
};

const authService = {
    register,
    login,
    logout,
};

export default authService;