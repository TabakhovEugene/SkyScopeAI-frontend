import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, reset } from '../store/AuthSlice';
import type { RootState, AppDispatch } from '../store/store';

const USER_AVATAR_URL =
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80';

const Header: React.FC = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);

    const [menuOpen, setMenuOpen] = useState(false);

    const onLogout = () => {
        dispatch(logout());
        dispatch(reset());
        setMenuOpen(false);
        navigate('/login');
    };

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : 'auto';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [menuOpen]);

    const NavLinks = () => (
        <>
            <Link to="/create" onClick={() => setMenuOpen(false)}>Создать</Link>
            <Link to="/reports" onClick={() => setMenuOpen(false)}>Мои отчеты</Link>
            <Link to="/examples" onClick={() => setMenuOpen(false)}>Примеры</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>О проекте</Link>
        </>
    );

    return (
        <header className="max-w-[1920px] mx-auto px-6 py-6 flex items-center justify-between bg-white relative z-50">
            <Link to="/" className="text-2xl font-bold tracking-tight text-gray-900">
                SkyScope AI
            </Link>

            <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-gray-900">
                <NavLinks />
            </nav>

            {isAuthenticated ? (
                <div className="hidden md:flex items-center gap-4">
                    {user && (
                        <span className="text-sm font-medium text-gray-600">
                            {user}
                        </span>
                    )}
                    <button
                        onClick={onLogout}
                        className="flex items-center gap-3 bg-[#4F5D3B] text-white rounded-full pl-5 pr-2 py-1.5 hover:bg-[#3e4a2e] transition-colors shadow-md"
                    >
                        <span className="text-sm font-semibold">Выйти</span>
                        <img
                            src={USER_AVATAR_URL}
                            alt="Profile"
                            className="w-8 h-8 rounded-full border border-white/20 object-cover"
                        />
                    </button>
                </div>
            ) : (
                <div className="hidden md:flex items-center gap-4">
                    <Link to="/login" className="text-sm font-medium hover:text-[#4F5D3B]">
                        Вход
                    </Link>
                    <Link
                        to="/register"
                        className="bg-[#4F5D3B] text-white rounded-full px-6 py-2 hover:bg-[#3e4a2e] shadow-md text-sm font-semibold"
                    >
                        Регистрация
                    </Link>
                </div>
            )}

            <button
                className="md:hidden flex flex-col gap-1"
                onClick={() => setMenuOpen(true)}
            >
                <span className="w-6 h-0.5 bg-black" />
                <span className="w-6 h-0.5 bg-black" />
                <span className="w-6 h-0.5 bg-black" />
            </button>

            <div
                className={`fixed inset-0 bg-black/40 transition-opacity duration-300 ${
                    menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
                onClick={() => setMenuOpen(false)}
            />

            <aside
                className={`fixed top-0 right-0 h-screen w-[280px] bg-white z-50 transform transition-transform duration-300 ease-out
                ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className="p-6 flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-10">
                        <span className="text-lg font-semibold">Меню</span>
                        <button
                            onClick={() => setMenuOpen(false)}
                            className="text-2xl leading-none"
                        >
                            ×
                        </button>
                    </div>

                    {user && (
                        <div className="mb-8 text-sm text-gray-500">
                            {user}
                        </div>
                    )}

                    <nav className="flex flex-col gap-6 text-base font-medium">
                        <NavLinks />
                    </nav>

                    <div className="mt-auto">
                        {isAuthenticated ? (
                            <button
                                onClick={onLogout}
                                className="w-full mt-8 py-3 rounded-full bg-[#4F5D3B] text-white font-semibold"
                            >
                                Выйти
                            </button>
                        ) : (
                            <div className="flex flex-col gap-4 mt-8">
                                <Link to="/login" onClick={() => setMenuOpen(false)}>
                                    Вход
                                </Link>
                                <Link to="/register" onClick={() => setMenuOpen(false)}>
                                    Регистрация
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </aside>
        </header>
    );
};

export default Header;
