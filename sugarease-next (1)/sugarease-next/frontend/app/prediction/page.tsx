'use client';

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { getApiBase } from '../apiConfig';

export default function PredictionPage() {
    const [prediction, setPrediction] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${getApiBase()}/api/predict-trends`)
            .then(res => res.json())
            .then(data => {
                setPrediction(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) return <div className="container"><Navbar /><h1>Analyzing...</h1></div>;

    return (
        <div className="container">
            <Navbar />
            <h1 style={{ fontSize: 'var(--text-2xl)' }}>Future Prediction</h1>
            <p className="text-muted" style={{ fontSize: 'var(--text-lg)', marginBottom: '32px' }}>Based on your past readings, here is what we expect next week.</p>

            {!prediction ? (
                <div className="card">
                    <h2>More Data Needed</h2>
                    <p>Please add at least 7 days of readings to see future predictions.</p>
                </div>
            ) : (
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                    <section className="card">
                        <h2>Fasting Prediction</h2>
                        <div style={{ fontSize: 'var(--text-2xl)', fontWeight: '800', color: 'var(--primary)', marginBottom: '16px' }}>
                            ~{prediction.fasting.value} <span style={{ fontSize: 'var(--text-base)' }}>mg/dL</span>
                        </div>
                        <div style={{ color: prediction.fasting.trend === 'stable' ? 'var(--secondary)' : 'var(--accent)' }}>
                            Trend: <strong>{prediction.fasting.trend.toUpperCase()}</strong>
                        </div>
                    </section>

                    <section className="card">
                        <h2>Post-Meal Prediction</h2>
                        <div style={{ fontSize: 'var(--text-2xl)', fontWeight: '800', color: 'var(--secondary)', marginBottom: '16px' }}>
                            ~{prediction.postmeal.value} <span style={{ fontSize: 'var(--text-base)' }}>mg/dL</span>
                        </div>
                        <div style={{ color: prediction.postmeal.trend === 'stable' ? 'var(--secondary)' : 'var(--accent)' }}>
                            Trend: <strong>{prediction.postmeal.trend.toUpperCase()}</strong>
                        </div>
                    </section>

                    <section className="card" style={{ gridColumn: '1 / -1' }}>
                        <h3>Medical Note</h3>
                        <p>These predictions are based on your recent habits. Always consult your doctor for medical advice.</p>
                    </section>
                </div>
            )}
        </div>
    );
}
