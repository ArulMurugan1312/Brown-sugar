'use client';

import { useState } from 'react';
import { MessageCircle, X, Send, Phone, Mail, User } from 'lucide-react';
import styles from './ChatBox.module.css';

export default function ChatBox() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={styles.container}>
            {isOpen && (
                <div className={styles.chatWindow}>
                    <div className={styles.header}>
                        <h3>Chat with us</h3>
                        <button onClick={() => setIsOpen(false)}>
                            <X size={20} color="white" />
                        </button>
                    </div>

                    <div className={styles.content}>
                        <div className={styles.contactCard}>
                            <div className={styles.contactRow}>
                                <User size={16} className={styles.icon} />
                                <span>C.R. Ulagesan</span>
                            </div>
                            <div className={styles.contactRow}>
                                <Phone size={16} className={styles.icon} />
                                <a href="tel:7373372721">7373372721</a>
                            </div>
                            <div className={styles.contactRow}>
                                <Mail size={16} className={styles.icon} />
                                <a href="mailto:crulagesan@gmail.com">crulagesan@gmail.com</a>
                            </div>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            Hello! How can we help you today?
                        </p>
                    </div>

                    <div className={styles.inputArea}>
                        <input
                            type="text"
                            placeholder="Type a message..."
                            className={styles.input}
                        />
                        <button className={styles.sendButton}>
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            )}

            <button
                className={styles.toggleButton}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle chat"
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
            </button>
        </div>
    );
}
