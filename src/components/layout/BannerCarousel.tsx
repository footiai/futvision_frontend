'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

// Carousel Icons
const ChevronLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>;

const ChevronRightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>;

interface BannerCarouselProps {
    banners: string[];
    containerClassName: string;
}

const BannerCarousel: React.FC<BannerCarouselProps> = ({ banners, containerClassName }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = useCallback(() => {
        if (!banners || banners.length === 0) return;
        setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, [banners]);

    const prevSlide = () => {
        if (!banners || banners.length === 0) return;
        setCurrentIndex((prevIndex) => (prevIndex - 1 + banners.length) % banners.length);
    };

    useEffect(() => {
        const timer = setTimeout(nextSlide, 5000); // Muda de slide a cada 5 segundos
        return () => clearTimeout(timer); // Limpa o timer ao desmontar o componente
    }, [currentIndex, nextSlide]);

    return (
        <div className={`relative w-full overflow-hidden rounded-2xl border border-white/10 shadow-lg ${containerClassName}`}>
            {/* Container dos slides */}
            <div className="flex transition-transform duration-700 ease-in-out h-full" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                {banners.map((banner, index) => (
                    <Image
                        key={index}
                        src={banner}
                        alt={`Banner ${index + 1}`}
                        width={1920}
                        height={695}
                        className="w-full h-full object-cover flex-shrink-0"
                    />
                ))}
            </div>

            {/* Botão Anterior */}
            <button onClick={prevSlide} className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 z-10">
                <ChevronLeftIcon />
            </button>

            {/* Botão Próximo */}
            <button onClick={nextSlide} className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 z-10">
                <ChevronRightIcon />
            </button>

            {/* Indicadores */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
                {banners.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-white scale-125' : 'bg-white/50'}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default BannerCarousel;