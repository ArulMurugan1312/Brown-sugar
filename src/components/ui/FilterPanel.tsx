'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import styles from './FilterPanel.module.css';

interface FilterPanelProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function FilterPanel({ isOpen, onClose }: FilterPanelProps) {
    const [priceRange, setPriceRange] = useState([0, 1000]);

    return (
        <>
            <div className={`${styles.overlay} ${isOpen ? styles.open : ''}`} onClick={onClose} />
            <aside className={`${styles.panel} ${isOpen ? styles.open : ''}`}>
                <div className={styles.header}>
                    <h2>Filters</h2>
                    <button onClick={onClose}><X size={24} /></button>
                </div>

                <div className={styles.section}>
                    <h3>Packet Size</h3>
                    <div className={styles.chips}>
                        {['250g', '500g', '1kg', 'Bulk'].map((size) => (
                            <button key={size} className={styles.chip}>{size}</button>
                        ))}
                    </div>
                </div>

                <div className={styles.section}>
                    <h3>Price Range</h3>
                    <div className={styles.rangeInputs}>
                        <input type="number" placeholder="Min" className={styles.input} />
                        <span>-</span>
                        <input type="number" placeholder="Max" className={styles.input} />
                    </div>
                </div>

                <div className={styles.section}>
                    <h3>Sort By</h3>
                    <select className={styles.select}>
                        <option>Popularity</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                    </select>
                </div>

                <div className={styles.footer}>
                    <button className={styles.applyButton} onClick={onClose}>Apply Filters</button>
                </div>
            </aside>
        </>
    );
}
