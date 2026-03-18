import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { login, reset } from './store/AuthSlice';
import type {RootState, AppDispatch} from './store/store';

const LoginPage: React.FC = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const { username, password } = formData;

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const { isAuthenticated, isLoading, isError, message } = useSelector(
        (state: RootState) => state.auth
    );

    useEffect(() => {
        if (isError) {
            console.error(message);
        }
        if (isAuthenticated) {
            navigate('/');
        }
        return () => {
            dispatch(reset());
        };
    }, [isAuthenticated, isError, message, navigate, dispatch]);

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(login({ username, password }));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Вход в систему</h2>

                {isError && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        {message}
                    </div>
                )}

                <form onSubmit={onSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Имя пользователя</label>
                        <input
                            type="text"
                            name="username"
                            value={username}
                            onChange={onChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4F5D3B] focus:border-transparent outline-none transition-all"
                            placeholder="Введите имя"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Пароль</label>
                        <input
                            type="password"
                            name="password"
                            value={password}
                            onChange={onChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4F5D3B] focus:border-transparent outline-none transition-all"
                            placeholder="Введите пароль"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-[#4F5D3B] text-white font-bold py-3 rounded-lg hover:bg-[#3e4a2e] transition-colors disabled:opacity-50"
                    >
                        {isLoading ? 'Загрузка...' : 'Войти'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Нет аккаунта?{' '}
                    <Link to="/register" className="font-medium text-[#4F5D3B] hover:underline">
                        Зарегистрироваться
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;