import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import type { RootState } from './store/store';
import Header from './components/Header';
import { useNavigate } from 'react-router-dom';

interface ReportCard {
    id: number;
    title: string;
    damaged_buildings: number;
    total_damage: number;
    date: string;
    predicted_recovery_date: string | null;
    image: string | null;
}

const MyReportsPage: React.FC = () => {
    const navigate = useNavigate();
    const { token } = useSelector((state: RootState) => state.auth);
    const [reports, setReports] = useState<ReportCard[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const response = await axios.get('/api/reports/my/', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                setReports(response.data);
            } catch (error) {
                console.error('Ошибка загрузки отчетов', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchReports();
    }, [token]);

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-[#919E86] selection:text-white pb-20">

            <Header />

            <main className="flex-grow flex flex-col items-center mt-12 px-4 w-full max-w-[1024px] mx-auto">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-medium text-center tracking-tight text-black mb-16">
                    Мои отчеты.
                </h1>

                {isLoading ? (
                    <p className="text-gray-400">Загрузка...</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {reports.map(report => (
                            <div
                                key={report.id}
                                className="bg-white rounded-2xl shadow-md overflow-hidden"
                            >
                                <div
                                    className="h-44 bg-cover bg-center"
                                    style={{
                                        backgroundImage: `url(${report.image || '/placeholder.jpg'})`,
                                    }}
                                />

                                <div className="p-6 space-y-2">
                                    <h3 className="text-lg font-medium">
                                        {report.title}
                                    </h3>

                                    <p className="text-sm text-gray-600">
                                        Поврежденных зданий: {report.damaged_buildings}
                                    </p>

                                    <p className="text-sm text-gray-600">
                                        Сумма восстановления: {report.total_damage} млн $
                                    </p>

                                    <div className="text-sm text-gray-600 space-y-1">
                                        <p>
                                            Создан: {new Date(report.date).toLocaleDateString()}
                                        </p>

                                        <p>
                                            Окончание восстановления:{" "}
                                            {report.predicted_recovery_date
                                                ? new Date(report.predicted_recovery_date).toLocaleDateString()
                                                : "Прогнозируется..."}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => navigate(`/reports/${report.id}`)}
                                        className="pt-3 font-medium text-black"
                                    >
                                        Редактировать →
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="flex justify-center my-20">
                    <button className="px-6 py-3 rounded-full bg-[#4F5D3B] text-white">
                        Показать еще…
                    </button>
                </div>
            </main>

            <footer className="w-full max-w-[1440px] mx-auto px-6 py-8 flex justify-between items-center text-[10px] md:text-xs text-gray-500 uppercase font-mono tracking-widest border-t border-gray-50">
                <span>© SkyScope AI. 2025</span>
                <span>All Rights Reserved</span>
            </footer>
        </div>
    );
};

export default MyReportsPage;
