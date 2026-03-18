import React from 'react';

import MainImg from '../public/main.png'

import Header from './components/Header';

const MainPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-[#919E86] selection:text-white pb-20">

            <Header />

            <main className="flex flex-col items-center mt-16 md:mt-24 px-4 w-full overflow-x-hidden">

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium text-center tracking-tighter leading-[1.05] max-w-5xl mx-auto mb-20 text-black">
                    Создайте полную картину последствий.
                </h1>

                <div className="relative w-full max-w-[1920px] mx-auto">

                    <div className="absolute inset-x-0 bottom-0 top-[25%] bg-[#919E86] rounded-[2.5rem] md:rounded-[3.5rem]" />

                    <div className="relative z-10 mx-auto w-[90%] md:w-[85%] max-w-[1080px] aspect-[16/10] bg-black rounded-[20px] md:rounded-[40px] border-[8px] md:border-[16px] border-black shadow-2xl overflow-hidden">
                        <img
                            src={MainImg}
                            alt="Спутниковый снимок"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                <p className="text-gray-500 text-xs md:text-sm text-center max-w-4xl mx-auto pt-16 pb-8 px-4 leading-relaxed font-normal">
                    Искусственный интеллект SkyScope обеспечивает истинную четкость в условиях спутникового хаоса — реальную информацию о повреждениях без шума.
                </p>
            </main>
        </div>
    );
};

export default MainPage;