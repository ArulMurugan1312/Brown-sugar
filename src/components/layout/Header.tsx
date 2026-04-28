'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    ShoppingBag,
    User,
    Menu,
    X,
    Home,

    LayoutDashboard,
    Phone,
    Mail
} from 'lucide-react';
import styles from './Header.module.css';
import { useCart } from '@/context/CartContext';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { totalItems } = useCart();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <>
            <header className={styles.header}>
                <div className={styles.container}>
                    <button className={styles.menuButton} onClick={toggleMenu}>
                        <Menu size={24} color="var(--primary)" />
                    </button>

                    <Link href="/" className={styles.logo}>
                        <div className={styles.logoIcon}>
                            <Image src="/icon.png" alt="M" width={32} height={32} />
                        </div>
                        <span>MATHULLYAM</span>
                    </Link>

                    <div className={styles.actions}>
                        <Link href="/cart" className={styles.iconButton}>
                            <ShoppingBag size={24} color="var(--primary)" />
                            {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
                        </Link>
                        <Link href="/profile" className={styles.iconButton + " " + styles.desktopOnly}>
                            <User size={24} color="var(--primary)" />
                        </Link>
                    </div>
                </div>
            </header>

            {/* Sidebar Navigation */}
            <div
                className={`${styles.sidebarOverlay} ${isMenuOpen ? styles.open : ''}`}
                onClick={toggleMenu}
            />

            <aside className={`${styles.sidebar} ${isMenuOpen ? styles.open : ''}`}>
                <div className={styles.sidebarHeader}>
                    <div className={styles.logo}>
                        <Image src="/icon.png" alt="M" width={24} height={24} />
                        <span>MATHULLYAM</span>
                    </div>
                    <button className={styles.closeButton} onClick={toggleMenu}>
                        <X size={24} />
                    </button>
                </div>

                <nav className={styles.menuList}>
                    <Link href="/" className={styles.menuItem} onClick={toggleMenu}>
                        <Home size={20} />
                        Home
                    </Link>
                    <Link href="/admin" className={styles.menuItem} onClick={toggleMenu}>
                        <LayoutDashboard size={20} />
                        Admin Dashboard
                    </Link>

                    <Link href="/profile" className={styles.menuItem} onClick={toggleMenu}>
                        <User size={20} />
                        My Profile
                    </Link>
                </nav>

                <div className={styles.contactSection}>
                    <div className={styles.contactTitle}>Contact Support</div>
                    <div className={styles.contactItem}>
                        <User size={16} color="var(--primary)" />
                        <span>C.R. Ulagesan</span>
                    </div>
                    <div className={styles.contactItem}>
                        <Phone size={16} color="var(--primary)" />
                        <a href="tel:7373372721">7373372721</a>
                    </div>
                    <div className={styles.contactItem}>
                        <Mail size={16} color="var(--primary)" />
                        <a href="mailto:crulagesan@gmail.com">crulagesan@gmail.com</a>
                    </div>
                </div>
            </aside>
        </>
    );
}
