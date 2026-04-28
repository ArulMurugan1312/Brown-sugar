'use client';

import { useState, useEffect } from 'react';
import { Star, Truck, ShieldCheck, Leaf } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import ImageCarousel from '@/components/ui/ImageCarousel';
import QuantitySelector from '@/components/ui/QuantitySelector';
import styles from './page.module.css';
import { useCart } from '@/context/CartContext';

interface Product {
    id: string;
    name: string;
    price: number;
    size: string;
    image: string;
    description: string;
    rating: number;
    reviews: number;
}

export default function ProductDetail() {
    const { id } = useParams();
    const router = useRouter();
    const { addToCart } = useCart();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [size, setSize] = useState('500g'); // Default, but maybe should come from product options
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (!id) return;

        async function fetchProduct() {
            try {
                const res = await fetch(`/api/products/${id}`);
                if (!res.ok) {
                    throw new Error('Product not found');
                }
                const data = await res.json();
                setProduct(data);
                if (data.size) setSize(data.size);
            } catch (error) {
                console.error("Failed to fetch product", error);
            } finally {
                setLoading(false);
            }
        }
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (product) {
            addToCart({ ...product, size }, quantity);
            alert('Added to cart!');
        }
    };

    const handleBuyNow = () => {
        if (product) {
            addToCart({ ...product, size }, quantity);
            router.push('/cart');
        }
    };

    if (loading) {
        return <div className={styles.container}><p>Loading product...</p></div>;
    }

    if (!product) {
        return <div className={styles.container}><p>Product not found.</p></div>;
    }

    // Prepare images array (using product image 3 times as placeholder for carousel if only 1 image exists)
    const productImages = [product.image, product.image, product.image];

    return (
        <div className={styles.container}>
            <div className={styles.gallery}>
                <ImageCarousel images={productImages} />
            </div>

            <div className={styles.info}>
                <div className={styles.header}>
                    <h1 className={styles.title}>{product.name}</h1>
                    <div className={styles.rating}>
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={16}
                                fill={i < Math.floor(product.rating) ? "#D4AF37" : "none"}
                                color="#D4AF37"
                            />
                        ))}
                        <span>({product.reviews} Reviews)</span>
                    </div>
                    <p className={styles.price}>₹{product.price}</p>
                </div>

                <div className={styles.section}>
                    <h3>Packet Size</h3>
                    <div className={styles.chips}>
                        {['250g', '500g', '1kg'].map((s) => (
                            <button
                                key={s}
                                className={`${styles.chip} ${size === s ? styles.activeChip : ''}`}
                                onClick={() => setSize(s)}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.section}>
                    <h3>Quantity</h3>
                    <QuantitySelector
                        quantity={quantity}
                        onIncrease={() => setQuantity(q => q + 1)}
                        onDecrease={() => setQuantity(q => q - 1)}
                        size="lg"
                    />
                </div>

                <div className={styles.description}>
                    <h3>Description</h3>
                    <p>
                        {product.description}
                    </p>
                </div>

                <div className={styles.features}>
                    <div className={styles.feature}>
                        <Leaf size={20} color="var(--success)" />
                        <span>100% Organic</span>
                    </div>
                    <div className={styles.feature}>
                        <ShieldCheck size={20} color="var(--primary)" />
                        <span>Quality Tested</span>
                    </div>
                    <div className={styles.feature}>
                        <Truck size={20} color="var(--text-muted)" />
                        <span>Fast Delivery</span>
                    </div>
                </div>
            </div>

            <div className={styles.actions}>
                <button className={styles.addToCart} onClick={handleAddToCart}>Add to Cart</button>
                <button className={styles.buyNow} onClick={handleBuyNow}>Buy Now</button>
            </div>
        </div>
    );
}
