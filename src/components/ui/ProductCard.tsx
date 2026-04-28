'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import styles from './ProductCard.module.css';

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    image: string;
    size: string;
}

export default function ProductCard({ id, name, price, image, size }: ProductCardProps) {
    return (
        <Link href={`/products/${id}`} className={styles.card}>
            <div className={styles.imageContainer}>
                <Image src={image} alt={name} fill className={styles.image} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
                <span className={styles.sizeTag}>{size}</span>
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>{name}</h3>
                <div className={styles.footer}>
                    <span className={styles.price}>₹{price}</span>
                    <button className={styles.addButton} suppressHydrationWarning>
                        <ShoppingCart size={18} />
                    </button>
                </div>
            </div>
        </Link>
    );
}
