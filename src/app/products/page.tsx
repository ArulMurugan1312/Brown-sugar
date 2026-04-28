'use client';
import { useState, useEffect } from 'react';
import { Filter, SlidersHorizontal } from 'lucide-react';
import ProductCard from '@/components/ui/ProductCard';
import FilterPanel from '@/components/ui/FilterPanel';
import styles from './page.module.css';

interface Product {
    id: string;
    name: string;
    price: number;
    size: string;
    image: string;
    categoryId: string;
    description: string;
    rating: number;
    reviews: number;
}

export default function ProductListing() {
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const res = await fetch('/api/products');
                const data = await res.json();
                setProducts(data);
            } catch (error) {
                console.error("Failed to fetch products", error);
            } finally {
                setLoading(false);
            }
        }
        fetchProducts();
    }, []);

    if (loading) {
        return <div className={styles.container}><p>Loading products...</p></div>;
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>All Products</h1>
                <button
                    className={styles.filterButton}
                    onClick={() => setIsFilterOpen(true)}
                >
                    <SlidersHorizontal size={20} />
                    <span>Filters</span>
                </button>
            </div>

            <div className={styles.grid}>
                {products.length > 0 ? (
                    products.map((product) => (
                        <div key={product.id} className={styles.cardWrapper}>
                            <ProductCard {...product} />
                        </div>
                    ))
                ) : (
                    <p>No products found.</p>
                )}
            </div>

            <FilterPanel
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
            />
        </div>
    );
}
