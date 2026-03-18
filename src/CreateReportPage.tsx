import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useSelector } from 'react-redux';
import type {RootState} from './store/store';
import Header from './components/Header';

const CreateReportPage: React.FC = () => {
    const navigate = useNavigate();
    const { token } = useSelector((state: RootState) => state.auth);
    const [isLoading, setIsLoading] = useState(false);

    // Состояние формы
    const [formData, setFormData] = useState({
        title: '',
        creator_name: '', // Чисто визуально, бэк берет юзера из токена
        terrain_details: '',
        date: '',
        continent: '',
        country: '',
        city: '',
        note: '',
        image_filename: '' // Важное поле для вашего алгоритма
    });

    // Универсальный обработчик ввода
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Отправляем запрос на Django
            // Обратите внимание: baseURL уже настроен в vite proxy или axios config,
            // но здесь я пишу полный путь для надежности, если прокси не настроен.
            const response = await axios.post('/api/reports/create/', formData, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` // Токен из Redux
                }
            });

            if (response.status === 201) {
                // Успех! Переходим на страницу просмотра отчета
                const reportId = response.data.report_id;
                navigate(`/reports/${reportId}`);
            }
        } catch (error: any) {
            console.error("Ошибка создания отчета:", error);
            const errorMsg = error.response?.data?.error || "Произошла ошибка при создании отчета";
            alert(errorMsg);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-[#919E86] selection:text-white">

            <Header />

            <main className="flex-grow flex flex-col items-center mt-12 px-4 w-full max-w-[1024px] mx-auto">

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-medium text-center tracking-tight text-black mb-16">
                    Новый отчет об ущербе.
                </h1>

                <form onSubmit={handleSubmit} className="w-full grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-8 mb-20">

                    <div className="md:col-span-4 flex flex-col gap-2">
                        <label className="text-sm md:text-base text-gray-800 font-normal">Название</label>
                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            type="text"
                            placeholder="Отчет #1"
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-600 placeholder:text-gray-300 focus:outline-none focus:border-[#4F5D3B] transition-colors"
                            required
                        />
                    </div>
                    <div className="md:col-span-8 flex flex-col gap-2">
                        <label className="text-sm md:text-base text-gray-800 font-normal">ФИО создателя</label>
                        <input
                            name="creator_name"
                            value={formData.creator_name}
                            onChange={handleChange}
                            type="text"
                            placeholder="Иванов И.И."
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-600 placeholder:text-gray-300 focus:outline-none focus:border-[#4F5D3B] transition-colors"
                        />
                    </div>

                    <div className="md:col-span-8 flex flex-col gap-2">
                        <label className="text-sm md:text-base text-gray-800 font-normal">Рельеф и другие особенности</label>
                        <input
                            name="terrain_details"
                            value={formData.terrain_details}
                            onChange={handleChange}
                            type="text"
                            placeholder="Горная местность, лес..."
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-600 placeholder:text-gray-300 focus:outline-none focus:border-[#4F5D3B] transition-colors"
                        />
                    </div>
                    <div className="md:col-span-4 flex flex-col gap-2">
                        <label className="text-sm md:text-base text-gray-800 font-normal">Дата катастрофы</label>
                        <input
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            type="date" // Изменил на type="date" для удобства
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-600 placeholder:text-gray-300 focus:outline-none focus:border-[#4F5D3B] transition-colors"
                            required
                        />
                    </div>

                    <div className="md:col-span-4 flex flex-col gap-2">
                        <label className="text-sm md:text-base text-gray-800 font-normal">Материк</label>
                        <input
                            name="continent"
                            value={formData.continent}
                            onChange={handleChange}
                            type="text"
                            placeholder="Евразия"
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-600 placeholder:text-gray-300 focus:outline-none focus:border-[#4F5D3B] transition-colors"
                        />
                    </div>
                    <div className="md:col-span-4 flex flex-col gap-2">
                        <label className="text-sm md:text-base text-gray-800 font-normal">Страна</label>
                        <input
                            name="country"
                            value={formData.country}
                            onChange={handleChange}
                            type="text"
                            placeholder="Россия"
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-600 placeholder:text-gray-300 focus:outline-none focus:border-[#4F5D3B] transition-colors"
                        />
                    </div>
                    <div className="md:col-span-4 flex flex-col gap-2">
                        <label className="text-sm md:text-base text-gray-800 font-normal">Город</label>
                        <input
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            type="text"
                            placeholder="Орск"
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-600 placeholder:text-gray-300 focus:outline-none focus:border-[#4F5D3B] transition-colors"
                            required
                        />
                    </div>

                    <div className="md:col-span-12 flex flex-col gap-2">
                        <label className="text-sm md:text-base text-gray-800 font-normal">Примечание</label>
                        <input
                            name="note"
                            value={formData.note}
                            onChange={handleChange}
                            type="text"
                            placeholder="Дополнительная информация"
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-600 placeholder:text-gray-300 focus:outline-none focus:border-[#4F5D3B] transition-colors"
                        />
                    </div>

                    <div className="md:col-span-12 flex flex-col gap-2 mt-4">
                        <label className="text-sm md:text-base text-gray-800 font-normal">
                            Имя файла снимка (на сервере)
                        </label>
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-grow">
                                <input
                                    name="image_filename"
                                    value={formData.image_filename}
                                    onChange={handleChange}
                                    type="text"
                                    placeholder="Например: guatemala-volcano_00000003_post_disaster.png"
                                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 bg-white focus:outline-none focus:border-[#4F5D3B]"
                                    required
                                />
                                <p className="text-xs text-gray-400 mt-1 ml-1">
                                    Для теста введите имя файла из папки датасета.
                                </p>
                            </div>
                            <button
                                type="button"
                                className="bg-[#8CDD9E] hover:bg-[#7bc48d] text-gray-800/80 font-medium px-8 py-3 rounded-lg transition-colors whitespace-nowrap h-[50px]"
                            >
                                Обзор...
                            </button>
                        </div>
                    </div>

                    <div className="md:col-span-12 flex justify-center mt-8">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="bg-[#4F5D3B] hover:bg-[#3e4a2e] text-white font-bold px-12 py-3 rounded-full shadow-lg transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Обработка AI...' : 'Создать отчет'}
                        </button>
                    </div>

                </form>
            </main>

            <footer className="w-full max-w-[1440px] mx-auto px-6 py-8 flex justify-between items-center text-[10px] md:text-xs text-gray-500 uppercase font-mono tracking-widest border-t border-gray-50 mt-auto">
                <span>© SkyScope AI. 2025</span>
                <span>All Rights Reserved</span>
            </footer>
        </div>
    );
};

export default CreateReportPage;