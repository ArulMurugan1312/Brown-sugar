'use client';

import { Minus, Plus } from 'lucide-react';
import styles from './QuantitySelector.module.css';

interface QuantitySelectorProps {
    quantity: number;
    onIncrease: () => void;
    onDecrease: () => void;
    size?: 'sm' | 'md' | 'lg';
}

export default function QuantitySelector({
    quantity,
    onIncrease,
    onDecrease,
    size = 'md'
}: QuantitySelectorProps) {
    return (
        <div className={`${styles.container} ${styles[size]}`}>
            <button
                className={styles.button}
                onClick={onDecrease}
                disabled={quantity <= 1}
            >
                <Minus size={size === 'sm' ? 14 : 18} />
            </button>

            <span className={styles.value}>{quantity}</span>

            <button className={styles.button} onClick={onIncrease}>
                <Plus size={size === 'sm' ? 14 : 18} />
            </button>
        </div>
    );
}
