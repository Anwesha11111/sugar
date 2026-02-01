'use client';

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { translations } from '../translations';

export default function InferencePage() {
    const [lang, setLang] = useState('en');
    const [data, setData] = useState<any>(null);

    useEffect(() => {
        const savedLang = localStorage.getItem('lang') || 'en';
        setLang(savedLang);

        const cached = localStorage.getItem('lastHealthData');
        if (cached) {
            setData(JSON.parse(cached));
        }
    }, []);

    const t = translations[lang];
    const it = t.inference;

    if (!data) {
        return (
            <div className="container">
                <Navbar />
                <div className="card" style={{ marginTop: '40px', textAlign: 'center' }}>
                    <h2>{lang === 'en' ? 'No analysis found. Please check health in dashboard first.' : 'ಯಾವುದೂ ವಿಶ್ಲೇಷಣೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೊದಲು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ.'}</h2>
                </div>
            </div>
        );
    }

    const { impactAnalysis, risk_score, risk_category } = data;

    return (
        <div className="container">
            <Navbar />

            <header style={{ marginTop: '20px', marginBottom: '32px' }}>
                <h1 style={{ color: '#1e3a8a', display: 'flex', alignItems: 'center', gap: '15px', fontSize: 'var(--text-2xl)' }}>
                    <span role="img" aria-label="microscope" style={{ fontSize: 'clamp(32px, 8vw, 40px)' }}>🔬</span> {it.title}
                </h1>
                <p style={{ fontSize: 'var(--text-lg)', color: 'var(--muted)' }}>{it.subtitle}</p>
            </header>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f0f7ff', padding: 'clamp(20px, 5vw, 40px)' }}>
                    <div style={{
                        width: 'clamp(180px, 50vw, 240px)',
                        height: 'clamp(180px, 50vw, 240px)',
                        borderRadius: '50%',
                        border: `clamp(10px, 3vw, 16px) solid ${risk_score > 50 ? 'var(--critical)' : 'var(--accent)'}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'white',
                        boxShadow: 'var(--shadow)'
                    }}>
                        <span style={{ fontSize: 'clamp(48px, 12vw, 64px)', fontWeight: '800', color: risk_score > 50 ? 'var(--critical)' : 'var(--accent)' }}>{risk_score}</span>
                        <span style={{ fontSize: 'var(--text-base)', color: 'var(--muted)', fontWeight: '600' }}>/100</span>
                    </div>
                    <h2 style={{ marginTop: '32px', fontSize: 'clamp(24px, 6vw, 36px)', color: '#1e3a8a', textAlign: 'center' }}>
                        {risk_category}
                    </h2>
                </div>

                <div className="card" style={{ padding: 'clamp(20px, 5vw, 32px)' }}>
                    <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: 'var(--text-xl)' }}>
                        <span role="img" aria-label="bar chart" style={{ fontSize: 'clamp(24px, 5vw, 32px)' }}>📊</span> {it.riskFactors}
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
                        {[
                            { label: it.postMealDev, val: impactAnalysis.postMealDeviation },
                            { label: it.fastingDev, val: impactAnalysis.fastingDeviation },
                            { label: it.postMealSugar, val: impactAnalysis.postMealSugar },
                            { label: it.fastingSugar, val: impactAnalysis.fastingSugar },
                            { label: it.dietType, val: impactAnalysis.dietTypeImpact }
                        ].map((factor, idx) => (
                            <div key={idx} className="card" style={{ padding: '20px', marginBottom: '0' }}>
                                <p style={{ fontWeight: '700', fontSize: '18px', marginBottom: '12px' }}>{factor.label}</p>
                                <div style={{ height: '12px', background: '#e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                                    <div style={{ width: `${factor.val}%`, height: '100%', background: 'linear-gradient(to right, #6366f1, #8b5cf6)', borderRadius: '10px' }} />
                                </div>
                                <p style={{ marginTop: '8px', fontSize: '16px', fontWeight: '600', color: 'var(--muted)' }}>{factor.val}%</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '32px' }}>
                <div className="card" style={{ borderLeft: `clamp(8px, 2vw, 16px) solid ${impactAnalysis.exerciseImpact === 'High' ? 'var(--critical)' : 'var(--secondary)'}`, padding: 'clamp(20px, 5vw, 40px)' }}>
                    <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                        <span role="img" aria-label="runner" style={{ fontSize: 'clamp(32px, 8vw, 48px)' }}>🏃</span>
                        <div style={{ flex: 1, minWidth: '240px' }}>
                            <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '12px' }}>{lang === 'en' ? 'Exercise Impact Analysis' : 'ವ್ಯಾಯಾಮದ ಪ್ರಭಾವದ ವಿಶ್ಲೇಷಣೆ'}</h2>
                            <p style={{ fontSize: 'var(--text-lg)', marginBottom: '16px' }}>
                                {lang === 'en' ? 'Regular exercise is crucial for blood sugar management' : 'ರಕ್ತದ ಸಕ್ಕರೆ ನಿರ್ವಹಣೆಯಲ್ಲಿ ನಿಯಮಿತ ವ್ಯಾಯಾಮ ಬಹಳ ಮುಖ್ಯ'}
                            </p>
                            <p style={{ fontSize: 'var(--text-base)', fontWeight: '700' }}>
                                Impact: <span style={{ color: impactAnalysis.exerciseImpact === 'High' ? 'var(--critical)' : 'var(--secondary)' }}>
                                    {impactAnalysis.exerciseImpact === 'High' ? it.high : it.medium}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
