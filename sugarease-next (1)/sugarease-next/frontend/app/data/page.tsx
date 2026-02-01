'use client';

import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { translations } from '../translations';
import { getApiBase } from '../apiConfig';

export default function DataPage() {
    const [data, setData] = useState([]);
    const [lang, setLang] = useState('en');

    useEffect(() => {
        const savedLang = localStorage.getItem('lang') || 'en';
        setLang(savedLang);

        fetch(`${getApiBase()}/api/data`)
            .then(res => res.json())
            .then(json => setData(json || []));
    }, []);

    const t = translations[lang];

    return (
        <div className="container">
            <Navbar />
            <h1 style={{ fontSize: 'var(--text-2xl)' }}>{lang === 'en' ? 'History Log' : 'ಇತಿಹಾಸ ಲಾಗ್'}</h1>
            <p className="text-muted" style={{ fontSize: 'var(--text-lg)', marginBottom: '40px' }}>
                {lang === 'en' ? 'A complete list of your past readings.' : 'ನಿಮ್ಮ ಹಿಂದಿನ ಎಲ್ಲಾ ರೀಡಿಂಗ್‌ಗಳ ಪಟ್ಟಿ.'}
            </p>

            <div className="card" style={{ padding: '0', overflowX: 'auto', borderRadius: '12px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--text-base)' }}>
                    <thead style={{ background: '#f1f5f9', borderBottom: '2px solid var(--border)' }}>
                        <tr>
                            <th style={{ padding: '20px', textAlign: 'left' }}>{lang === 'en' ? 'Date' : 'ದಿನಾಂಕ'}</th>
                            <th style={{ padding: '20px', textAlign: 'left' }}>{t.dashboard.fasting}</th>
                            <th style={{ padding: '20px', textAlign: 'left' }}>{t.dashboard.postMeal}</th>
                            <th style={{ padding: '20px', textAlign: 'left' }}>{t.dashboard.diet}</th>
                            <th style={{ padding: '20px', textAlign: 'left' }}>{t.dashboard.exercise}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '20px' }}>{row.Date}</td>
                                <td style={{ padding: '20px', fontWeight: '700', color: parseFloat(row.Fasting) > 126 ? 'var(--critical)' : 'inherit' }}>
                                    {row.Fasting}
                                </td>
                                <td style={{ padding: '20px', fontWeight: '700', color: parseFloat(row.PostMeal) > 200 ? 'var(--critical)' : 'inherit' }}>
                                    {row.PostMeal}
                                </td>
                                <td style={{ padding: '20px' }}>{row.DietType}</td>
                                <td style={{ padding: '20px' }}>{row.Exercise}</td>
                            </tr>
                        ))}
                        {data.length === 0 && (
                            <tr>
                                <td colSpan={5} style={{ padding: '40px', textAlign: 'center', color: 'var(--muted)' }}>
                                    {lang === 'en' ? 'No readings found yet.' : 'ಇನ್ನೂ ಯಾವುದೇ ರೀಡಿಂಗ್‌ಗಳು ಪತ್ತೆಯಾಗಿಲ್ಲ.'}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
