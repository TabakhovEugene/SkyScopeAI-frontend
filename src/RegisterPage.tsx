import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { register, reset } from './store/AuthSlice';
import type {RootState, AppDispatch} from './store/store';

const RegisterPage: React.FC = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const { username, email, password } = formData;

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { isAuthenticated, isLoading, isError, message } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        if (isAuthenticated) navigate('/');
        return () => { dispatch(reset()); };
    }, [isAuthenticated, navigate, dispatch]);

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(register(formData));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Регистрация</h2>
                {isError && <div className="bg-red-100 text-red-700 px-4 py-3 rounded mb-4">{message}</div>}

                <form onSubmit={onSubmit} className="space-y-4">
                    <input type="text" name="username" value={username} onChange={onChange} placeholder="Имя пользователя" className="w-full px-4 py-2 border rounded-lg" required />
                    <input type="email" name="email" value={email} onChange={onChange} placeholder="Email" className="w-full px-4 py-2 border rounded-lg" required />
                    <input type="password" name="password" value={password} onChange={onChange} placeholder="Пароль" className="w-full px-4 py-2 border rounded-lg" required />
                    <button type="submit" disabled={isLoading} className="w-full bg-[#4F5D3B] text-white font-bold py-3 rounded-lg hover:bg-[#3e4a2e] disabled:opacity-50">
                        {isLoading ? 'Создание...' : 'Зарегистрироваться'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Уже есть аккаунт? <Link to="/login" className="font-medium text-[#4F5D3B] hover:underline">Войти</Link>
                </p>
            </div>
        </div>
    );
};
export default RegisterPage;