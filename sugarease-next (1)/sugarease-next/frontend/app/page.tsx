'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { translations } from './translations';
import Navbar from './components/Navbar';

export default function LandingPage() {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') || 'en';
    setLang(savedLang);
  }, []);

  const t = translations[lang];

  return (
    <div className="container" style={{ padding: '0 clamp(16px, 4vw, 40px)', width: '100%', boxSizing: 'border-box' }}>
      <Navbar />

      <main className="flex-hero">
        <div style={{ flex: 1 }}>
          <h1>{t.title}</h1>
          <p className="hero-subtitle">{t.subtitle}</p>

          <Link href="/dashboard" className="btn-cta">
            {t.cta}
          </Link>

          <p style={{ color: 'var(--muted)', fontSize: 'var(--text-base)', marginTop: '12px' }}>
            {t.tagline}
          </p>
        </div>

        <div className="hero-img-container">
          <Image
            src="/hero_nurse_elderly_1769688951120.png"
            alt="Care"
            width={400}
            height={400}
            className="hero-img"
            style={{ borderRadius: '40px', width: '100%', height: 'auto', maxWidth: '500px' }}
          />
        </div>
      </main>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginTop: '40px' }}>
        <div className="card feature-card">
          <h3 style={{ color: '#1e3a8a' }}>{t.welcome}</h3>
          <p>Sugar Ease helps you track your glucose levels and health trends. Need help? Just tap the green buttons.</p>
        </div>

        <div className="card feature-card">
          <h3 style={{ color: '#1e3a8a' }}>{t.voiceTitle}</h3>
          <p>{t.voiceDesc}</p>
        </div>

        <div className="card feature-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <h3 style={{ color: '#1e3a8a' }}>{t.sosTitle}</h3>
            <span style={{ color: 'var(--critical)', fontSize: '28px', fontWeight: 'bold' }}>+</span>
          </div>
          <p>{t.sosDesc}</p>
        </div>
      </div>
    </div>
  );
}
