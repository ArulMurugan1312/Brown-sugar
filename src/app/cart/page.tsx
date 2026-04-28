'use client';

import Image from 'next/image';
import { Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import QuantitySelector from '@/components/ui/QuantitySelector';
import styles from './page.module.css';
import { useCart } from '@/context/CartContext';

export default function Cart() {
    const router = useRouter();
    const { items, removeFromCart, updateQuantity, clearCart, totalAmount } = useCart();

    const delivery = 50;
    const total = totalAmount + delivery;

    async function handleCheckout() {
        if (items.length === 0) return;

        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customer: 'Guest User',
                    items: items.map(i => `${i.quantity}x ${i.name} (${i.size})`).join(', '),
                    total: total
                })
            });

            if (res.ok) {
                alert('Order placed successfully!');
                clearCart();
                router.push('/admin');
            } else {
                alert('Failed to place order.');
            }
        } catch (error) {
            console.error(error);
            alert('Error processing request');
        }
    }

    if (items.length === 0) {
        return (
            <div className={styles.container}>
                <h1 className={styles.title}>Shopping Cart</h1>
                <p style={{ textAlign: 'center', marginTop: '40px', color: '#888' }}>Your cart is empty.</p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Shopping Cart</h1>

            <div className={styles.cartList}>
                {items.map((item) => (
                    <div key={item.id} className={styles.cartItem}>
                        <div className={styles.imageWrapper}>
                            <Image src={item.image} alt={item.name} fill className={styles.image} />
                        </div>
                        <div className={styles.itemDetails}>
                            <h3>{item.name}</h3>
                            <p className={styles.size}>{item.size}</p>
                            <div className={styles.priceRow}>
                                <span className={styles.price}>₹{item.price}</span>
                                <QuantitySelector
                                    quantity={item.quantity}
                                    onIncrease={() => updateQuantity(item.id, 1)}
                                    onDecrease={() => updateQuantity(item.id, -1)}
                                    size="sm"
                                />
                            </div>
                        </div>
                        <button className={styles.removeButton} onClick={() => removeFromCart(item.id)}>
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}
            </div>

            <div className={styles.summary}>
                <div className={styles.row}>
                    <span>Subtotal</span>
                    <span>₹{totalAmount}</span>
                </div>
                <div className={styles.row}>
                    <span>Delivery</span>
                    <span>₹{delivery}</span>
                </div>
                <div className={`${styles.row} ${styles.total}`}>
                    <span>Total</span>
                    <span>₹{total}</span>
                </div>

                <button className={styles.checkoutButton} onClick={handleCheckout}>
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
}
