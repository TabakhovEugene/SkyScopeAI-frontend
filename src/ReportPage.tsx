import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useSelector } from 'react-redux';
import type { RootState } from './store/store';
import Header from "./components/Header.tsx";

interface ReportData {
    id: number;
    title: string;
    stats: {
        total_damage: number;
        damaged_count: number;
    };
    disaster: {
        name: string;
        image_url: string;
        date: string;
    };
    location: {
        country: string;
        city: string;
    };
    note: string;
    recovery: {
        predicted_recovery_date: string | null;
    };
}

const ReportPage: React.FC = () => {
    const { id } = useParams();
    const [report, setReport] = useState<ReportData | null>(null);
    const [loading, setLoading] = useState(true);
    const { token } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const response = await axios.get(`/api/reports/${id}/`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setReport(response.data);
            } catch (error) {
                console.error("Ошибка загрузки отчета", error);
            } finally {
                setLoading(false);
            }
        };

        fetchReport();
    }, [id, token]);

    const handleDownloadPDF = async () => {
        if (!report) return;

        try {
            const response = await axios.get(
                `/api/reports/${report.id}/download/`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                    responseType: "blob",
                }
            );

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `report_${report.id}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error("Ошибка скачивания PDF", error);
        }
    };

    if (loading) return <div className="text-center mt-20">Загрузка данных AI...</div>;
    if (!report) return <div className="text-center mt-20 text-red-500">Отчет не найден</div>;

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-[#919E86] selection:text-white pb-20">
            <Header />

            <main className="max-w-7xl mx-auto px-4">
                {/* Заголовок */}
                <div className="mb-10 text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">
                        {report.title}
                    </h1>

                    <p className="text-gray-500 mb-6">
                        {report.location.country}, {report.location.city} —{" "}
                        {new Date(report.disaster.date).toLocaleDateString()}
                    </p>

                    <button
                        onClick={handleDownloadPDF}
                        className="px-6 py-3 rounded-full bg-[#4F5D3B] text-white hover:opacity-90 transition"
                    >
                        Скачать PDF отчет
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-2 bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
                        <div className="w-full overflow-hidden rounded-xl">
                            <img
                                src={report.disaster.image_url}
                                alt="Analyzed Disaster"
                                className="w-full h-auto max-h-[115vh] object-contain mx-auto"
                            />
                        </div>

                        <div className="mt-4 flex gap-4 text-xs text-gray-500 justify-center">
                            <span className="flex items-center gap-1">
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                Без повреждений
                            </span>
                            <span className="flex items-center gap-1">
                                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                                Незначительные повреждения
                            </span>
                            <span className="flex items-center gap-1">
                                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                                Существенные повреждения
                            </span>
                            <span className="flex items-center gap-1">
                                <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                                Разрушено
                            </span>
                        </div>
                    </div>

                    <div className="space-y-6">

                        <div className="bg-[#4F5D3B] text-white p-8 rounded-2xl shadow-lg">
                            <h3 className="text-lg opacity-80 mb-1">
                                Общий ущерб
                            </h3>
                            <div className="text-4xl font-bold">
                                {Number(report.stats.total_damage).toLocaleString('ru-RU')} $
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100">
                            <h3 className="text-gray-500 mb-2">
                                Поврежденных зданий
                            </h3>
                            <div className="text-5xl font-bold text-gray-900">
                                {report.stats.damaged_count}
                            </div>
                            <div className="mt-4 text-sm text-gray-400">
                                Обнаружено системой компьютерного зрения
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100">
                            <h3 className="text-gray-500 mb-2">
                                Ожидаемая дата завершения работ
                            </h3>

                            <div className="text-2xl font-bold text-gray-900">
                                {report.recovery?.predicted_recovery_date
                                    ? new Date(report.recovery.predicted_recovery_date).toLocaleDateString('ru-RU')
                                    : "Прогнозируется..."}
                            </div>

                            <div className="mt-4 text-sm text-gray-400">
                                Рассчитано на основе масштаба ущерба и типа катастрофы
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h4 className="font-semibold text-gray-700 mb-2">
                                Примечание:
                            </h4>
                            <p className="text-gray-600 italic">
                                "{report.note || "Нет примечания"}"
                            </p>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
};

export default ReportPage;