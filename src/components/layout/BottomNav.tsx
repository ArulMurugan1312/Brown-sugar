'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, ShoppingBag, User } from 'lucide-react';
import styles from './BottomNav.module.css';

export default function BottomNav() {
    const pathname = usePathname();

    const navItems = [
        { label: 'Home', icon: Home, path: '/' },
        { label: 'Products', icon: Search, path: '/products' },
        { label: 'Cart', icon: ShoppingBag, path: '/cart' },
        { label: 'Profile', icon: User, path: '/profile' },
    ];

    return (
        <nav className={styles.bottomNav}>
            {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                    <Link
                        key={item.path}
                        href={item.path}
                        className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                    >
                        <item.icon size={24} />
                        <span className={styles.label}>{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
