'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { translations } from '../translations';

export default function Navbar() {
    const [lang, setLang] = useState('en');

    useEffect(() => {
        const savedLang = localStorage.getItem('lang') || 'en';
        setLang(savedLang);
    }, []);

    const t = translations[lang];

    const toggleLang = () => {
        const newLang = lang === 'en' ? 'kn' : 'en';
        setLang(newLang);
        localStorage.setItem('lang', newLang);
        window.location.reload(); // Refresh to apply throughout the app
    };

    return (
        <nav className="nav-header" style={{ alignItems: 'center', width: '100%' }}>
            <Link href="/" className="btn-nav">
                {t.welcome}
            </Link>
            <Link href="/dashboard" className="btn-nav">
                {t.dashboard_nav}
            </Link>
            <Link href="/trends" className="btn-nav">
                {t.trends_nav}
            </Link>
            <Link href="/inference" className="btn-nav">
                {t.inference_nav}
            </Link>
            <Link href="/recommendations" className="btn-nav">
                {t.recommendations_nav}
            </Link>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link href="/sos" className="btn btn-critical" style={{ padding: '8px 16px', fontSize: '14px', margin: 0, textDecoration: 'none', width: 'auto', fontWeight: '800' }}>
                    {t.emergency_sos}
                </Link>
                <button
                    onClick={toggleLang}
                    className="btn-nav"
                    style={{
                        padding: '8px 16px',
                        fontSize: '14px',
                        fontWeight: '700',
                        cursor: 'pointer'
                    }}
                >
                    {lang === 'en' ? 'ಕನ್ನಡ' : 'English'}
                </button>
            </div>
        </nav>
    );
}
