import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type {RootState} from './store/store';
import MainPage from './MainPage';
import CreateReportPage from './CreateReportPage';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import ReportPage from "./ReportPage.tsx";
import MyReportsPage from "./MyReportsPage.tsx";

const PlaceholderPage = ({ title }: { title: string }) => (
    <div className="min-h-screen flex items-center justify-center text-2xl font-bold text-gray-400">
        Страница: {title}
    </div>
);

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
    const { isAuthenticated } = useSelector((state: RootState) => state.auth);
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
};

const App: React.FC = () => {
    return (
        <Router>
            <Routes>
                {/* --- Публичные маршруты --- */}
                <Route path="/" element={<MainPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/about" element={<PlaceholderPage title="О проекте" />} />

                <Route
                    path="/reports/:id"
                    element={
                        <ProtectedRoute>
                            <ReportPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/create"
                    element={
                        <ProtectedRoute>
                            <CreateReportPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/reports"
                    element={
                        <ProtectedRoute>
                            <MyReportsPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/examples"
                    element={
                        <ProtectedRoute>
                            <PlaceholderPage title="Примеры" />
                        </ProtectedRoute>
                    }
                />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
};

export default App;