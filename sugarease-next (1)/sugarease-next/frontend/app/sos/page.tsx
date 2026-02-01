'use client';

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Link from 'next/link';
import { translations } from '../translations';
import { getApiBase } from '../apiConfig';

export default function SOSPage() {
    const [contacts, setContacts] = useState([]);
    const [lang, setLang] = useState('en');

    useEffect(() => {
        const savedLang = localStorage.getItem('lang') || 'en';
        setLang(savedLang);

        fetch(`${getApiBase()}/api/emergency-contacts`)
            .then(res => res.json())
            .then(data => setContacts(data.contacts || []));
    }, []);

    const t = translations[lang].sos;

    const triggerSOS = (phone: string) => {
        const msg = lang === 'en' ? 'Emergency call is being made.' : 'ತುರ್ತು ಕರೆಯನ್ನು ಮಾಡಲಾಗುತ್ತಿದೆ.';
        speak(msg);

        // Short delay to allow speech to start
        setTimeout(() => {
            window.location.href = `tel:${phone}`;
        }, 1500);
    };

    const speak = (text: string) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang === 'en' ? 'en-IN' : 'kn-IN';
        utterance.rate = 0.8;
        window.speechSynthesis.speak(utterance);
    };

    return (
        <div className="container" style={{ textAlign: 'center' }}>
            <Navbar />

            <div className="card" style={{
                borderColor: 'var(--critical)',
                minHeight: '60vh',
                display: 'flex',
                flexDirection: 'column',
                padding: 'clamp(20px, 5vw, 40px)',
                width: '100%',
                boxSizing: 'border-box'
            }}>
                <h1 style={{ color: 'var(--critical)', fontSize: 'var(--text-2xl)', marginBottom: '24px' }}>{t.title}</h1>
                <p style={{ fontSize: 'var(--text-lg)', marginBottom: '40px' }}>{t.desc}</p>

                <div className="grid" style={{ gap: '20px' }}>
                    {contacts.map(contact => (
                        <button
                            key={contact.id}
                            onClick={() => triggerSOS(contact.phone)}
                            className="card"
                            style={{
                                background: 'white',
                                border: '4px solid var(--critical)',
                                textAlign: 'left',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '32px',
                                cursor: 'pointer',
                                transition: 'background 0.2s'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.background = '#fef2f2'}
                            onMouseOut={(e) => e.currentTarget.style.background = 'white'}
                        >
                            <div>
                                <div style={{ fontSize: 'clamp(24px, 5vw, 32px)', fontWeight: '800', color: 'var(--critical)', wordBreak: 'break-word' }}>{contact.name}</div>
                                <div style={{ fontSize: 'var(--text-base)', color: 'var(--muted)' }}>{contact.relationship}</div>
                            </div>
                            <svg width="clamp(32px, 8vw, 48px)" height="clamp(32px, 8vw, 48px)" viewBox="0 0 24 24" fill="var(--critical)" style={{ flexShrink: 0 }}>
                                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                            </svg>
                        </button>
                    ))}
                </div>

                <Link href="/dashboard" style={{ marginTop: '48px', fontSize: '24px', color: 'var(--muted)', fontWeight: '600' }}>
                    {lang === 'en' ? 'Go back' : 'ಹಿಂದಕ್ಕೆ ಹೋಗಿ'}
                </Link>
            </div>
        </div>
    );
}
