'use client';

import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { translations } from '../translations';
import { getApiBase } from '../apiConfig';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

export default function TrendsPage() {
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

    const labels = data.map(d => d.Date);
    const fastingData = data.map(d => parseFloat(d.Fasting));
    const postMealData = data.map(d => parseFloat(d.PostMeal));

    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'top' as const },
        },
        scales: {
            y: {
                beginAtZero: false,
                title: { display: true, text: 'mg/dL' }
            }
        }
    };

    const fastingChartData = {
        labels,
        datasets: [
            {
                label: t.dashboard.fasting,
                data: fastingData,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.5)',
                tension: 0.3,
                pointRadius: 8,
                pointBackgroundColor: data.map(d => {
                    const val = parseFloat(d.Fasting);
                    if (val > 126) return '#ef4444'; // Red
                    if (val > 100) return '#f59e0b'; // Yellow
                    return '#22c55e'; // Green
                })
            }
        ]
    };

    const postMealChartData = {
        labels,
        datasets: [
            {
                label: t.dashboard.postMeal,
                data: postMealData,
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.5)',
                tension: 0.3,
                pointRadius: 8,
                pointBackgroundColor: data.map(d => {
                    const val = parseFloat(d.PostMeal);
                    if (val > 200) return '#ef4444';
                    if (val > 140) return '#f59e0b';
                    return '#10b981';
                })
            }
        ]
    };

    return (
        <div className="container">
            <Navbar />
            <h1 style={{ fontSize: 'var(--text-2xl)' }}>{lang === 'en' ? 'Sugar Trends' : 'ಸಕ್ಕರೆ ಪ್ರವೃತ್ತಿಗಳು'}</h1>
            <p className="text-muted" style={{ fontSize: 'var(--text-lg)', marginBottom: '40px' }}>
                {lang === 'en' ? 'Track your health over time.' : 'ಕಾಲಾನಂತರದಲ್ಲಿ ನಿಮ್ಮ ಆರೋಗ್ಯವನ್ನು ಗಮನಿಸಿ.'}
            </p>

            <div className="card" style={{ marginBottom: '32px', padding: 'clamp(20px, 5vw, 40px)' }}>
                <h2 style={{ marginBottom: '24px', fontSize: 'var(--text-xl)' }}>{t.dashboard.fasting}</h2>
                <Line options={options} data={fastingChartData} />
                <div style={{ marginTop: '20px', fontSize: 'var(--text-base)', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    <span><span style={{ color: '#22c55e' }}>●</span> {lang === 'en' ? 'Good' : 'ಒಳ್ಳೆಯದು'}</span>
                    <span><span style={{ color: '#f59e0b' }}>●</span> {lang === 'en' ? 'Fair' : 'ಸರಾಸರಿ'}</span>
                    <span><span style={{ color: '#ef4444' }}>●</span> {lang === 'en' ? 'High' : 'ಹೆಚ್ಚು'}</span>
                </div>
            </div>

            <div className="card" style={{ padding: 'clamp(20px, 5vw, 40px)' }}>
                <h2 style={{ marginBottom: '24px', fontSize: 'var(--text-xl)' }}>{t.dashboard.postMeal}</h2>
                <Line options={options} data={postMealChartData} />
            </div>
        </div>
    );
}
