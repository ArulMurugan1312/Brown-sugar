'use client';

import { useState, useEffect } from 'react';

import {
    ShoppingBag,
    Users,
    DollarSign,
    Package,
    Settings,
    PlusCircle,
    FileBarChart,
    Calendar
} from 'lucide-react';
import styles from './page.module.css';

interface Order {
    id: string;
    customer: string;
    items: string;
    total: number;
    status: 'Pending' | 'Processing' | 'Delivered' | 'Cancelled';
    date: string;
}

export default function AdminDashboard() {
    const [currentDate, setCurrentDate] = useState('');
    const [orders, setOrders] = useState<Order[]>([]);
    const [stats, setStats] = useState({
        revenue: 0,
        totalOrders: 0,
        activeCustomers: 0, // Placeholder calculation
        pendingDeliveries: 0
    });

    useEffect(() => {
        setCurrentDate(new Date().toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }));

        async function fetchOrders() {
            try {
                const res = await fetch('/api/orders', { cache: 'no-store' });
                const data = await res.json();
                setOrders(data);

                // Calculate Stats
                const revenue = data.reduce((sum: number, order: Order) => sum + order.total, 0);
                const pending = data.filter((o: Order) => o.status === 'Pending').length;

                setStats({
                    revenue,
                    totalOrders: data.length,
                    activeCustomers: new Set(data.map((o: Order) => o.customer)).size,
                    pendingDeliveries: pending
                });
            } catch (error) {
                console.error("Failed to fetch orders", error);
            }
        }
        fetchOrders();
    }, []);

    return (
        <div className={styles.container}>
            {/* Header */}
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>Admin Overview</h1>
                    <p className={styles.subtitle}>Welcome back, Admin</p>
                </div>
                <div className={styles.date}>
                    <Calendar size={16} style={{ display: 'inline', marginRight: '8px' }} />
                    {currentDate}
                </div>
            </header>

            {/* Stats Grid */}
            <section className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <span className={styles.statTitle}>Total Revenue</span>
                        <DollarSign size={20} color="var(--accent)" />
                    </div>
                    <div>
                        <div className={styles.statValue}>₹{stats.revenue.toLocaleString('en-IN')}</div>
                        <span className={`${styles.statTrend} ${styles.trendUp}`}>
                            Updated just now
                        </span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <span className={styles.statTitle}>Total Orders</span>
                        <ShoppingBag size={20} color="var(--accent)" />
                    </div>
                    <div>
                        <div className={styles.statValue}>{stats.totalOrders}</div>
                        <span className={`${styles.statTrend} ${styles.trendUp}`}>
                            LIFETIME
                        </span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <span className={styles.statTitle}>Active Customers</span>
                        <Users size={20} color="var(--accent)" />
                    </div>
                    <div>
                        <div className={styles.statValue}>{stats.activeCustomers}</div>
                        <span className={styles.statTrend}>
                            Based on orders
                        </span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <span className={styles.statTitle}>Pending Deliveries</span>
                        <Package size={20} color="var(--accent)" />
                    </div>
                    <div>
                        <div className={styles.statValue}>{stats.pendingDeliveries}</div>
                        <span className={styles.statTrend}>
                            Action needed
                        </span>
                    </div>
                </div>
            </section>

            {/* Main Content Grid */}
            <div className={styles.contentGrid}>
                {/* Recent Orders */}
                <section className={styles.sectionCard}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Recent Orders</h2>
                        <button style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.9rem' }}>View All</button>
                    </div>

                    <div className={styles.tableContainer}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Items</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.slice(0, 5).map((order) => (
                                    <tr key={order.id}>
                                        <td>{order.id}</td>
                                        <td>{order.customer}</td>
                                        <td>{order.items}</td>
                                        <td style={{ fontWeight: 600 }}>₹{order.total}</td>
                                        <td>
                                            <span className={
                                                order.status === 'Delivered' ? styles.statusSuccess :
                                                    order.status === 'Pending' ? styles.statusPending :
                                                        styles.statusInfo
                                            }>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {orders.length === 0 && (
                                    <tr>
                                        <td colSpan={5} style={{ textAlign: 'center', padding: '20px' }}>No orders yet</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Quick Actions */}
                <section className={styles.sectionCard}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Quick Actions</h2>
                    </div>
                    <div className={styles.actionList}>
                        <button className={styles.actionButton}>
                            <PlusCircle size={20} />
                            <span>Add New Product</span>
                        </button>
                        <button className={styles.actionButton}>
                            <FileBarChart size={20} />
                            <span>Generate Sales Report</span>
                        </button>
                        <button className={styles.actionButton}>
                            <Users size={20} />
                            <span>Manage Customers</span>
                        </button>
                        <button className={styles.actionButton}>
                            <Settings size={20} />
                            <span>System Settings</span>
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
}
