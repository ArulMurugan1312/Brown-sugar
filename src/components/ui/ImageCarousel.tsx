'use client';

import Image from 'next/image';
import { useState, useRef } from 'react';
import styles from './ImageCarousel.module.css';

interface ImageCarouselProps {
    images: string[];
}

export default function ImageCarousel({ images }: ImageCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);

    const handleScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const index = Math.round(scrollLeft / clientWidth);
            setCurrentIndex(index);
        }
    };

    return (
        <div className={styles.carouselContainer}>
            <div
                className={styles.scrollContainer}
                ref={scrollRef}
                onScroll={handleScroll}
            >
                {images.map((img, index) => (
                    <div key={index} className={styles.slide}>
                        <div className={styles.imageWrapper}>
                            <Image src={img} alt={`Slide ${index + 1}`} fill className={styles.image} priority={index === 0} />
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles.dots}>
                {images.map((_, index) => (
                    <div
                        key={index}
                        className={`${styles.dot} ${currentIndex === index ? styles.activeDot : ''}`}
                    />
                ))}
            </div>
        </div>
    );
}
