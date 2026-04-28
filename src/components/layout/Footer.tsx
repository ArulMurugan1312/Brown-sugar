'use client';

import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.contactInfo}>
                <p>C.R. Ulagesan</p>
                <p>+91 73733 72721</p>
                <p>crulagesan@gmail.com</p>
            </div>
            <p className={styles.marketingText}>Marketed by CR trader</p>
        </footer>
    );
}
