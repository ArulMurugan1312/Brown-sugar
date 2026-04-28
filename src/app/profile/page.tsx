'use client';

import { useState, useEffect } from 'react';
import { MapPin, Phone, FileText, ChevronRight } from 'lucide-react';
import styles from './page.module.css';

interface Order {
    id: string;
    customer: string;
    items: string;
    total: number;
    status: 'Pending' | 'Processing' | 'Delivered' | 'Cancelled';
    date: string;
}

export default function Profile() {
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        async function fetchOrders() {
            try {
                const res = await fetch('/api/orders');
                const data = await res.json();
                // In a real app, verify user. Here just show all orders as it's a demo/personal app
                setOrders(data);
            } catch (error) {
                console.error("Failed to fetch orders", error);
            }
        }
        fetchOrders();
    }, []);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.avatar} />
                <div>
                    <h1 className={styles.name}>Golden Sugar Shop</h1>
                    <p className={styles.sub}>Retailer</p>
                </div>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Shop Details</h2>
                <div className={styles.infoRow}>
                    <MapPin size={20} className={styles.icon} />
                    <div>
                        <span className={styles.label}>Location</span>
                        <p>123 Sugar Lane, Sweet City</p>
                    </div>
                </div>
                <div className={styles.infoRow}>
                    <Phone size={20} className={styles.icon} />
                    <div>
                        <span className={styles.label}>Contact</span>
                        <p>+91 98765 43210</p>
                    </div>
                </div>
            </div>

            <div className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Recent Orders</h2>
                    <span className={styles.seeAll}>See All</span>
                </div>

                <div className={styles.orderList}>
                    {orders.length > 0 ? (
                        orders.slice(0, 5).map((order) => (
                            <div key={order.id} className={styles.orderCard}>
                                <div className={styles.orderIcon}>
                                    <FileText size={20} color="var(--primary)" />
                                </div>
                                <div className={styles.orderDetails}>
                                    <p className={styles.orderId}>Order #{order.id}</p>
                                    <span className={styles.status}>{order.status}</span>
                                </div>
                                <div className={styles.orderPrice}>
                                    ₹{order.total}
                                </div>
                                <ChevronRight size={16} color="#ccc" />
                            </div>
                        ))
                    ) : (
                        <p style={{ padding: '20px', textAlign: 'center', color: '#888' }}>No recent orders</p>
                    )}
                </div>
            </div>
        </div>
    );
}
