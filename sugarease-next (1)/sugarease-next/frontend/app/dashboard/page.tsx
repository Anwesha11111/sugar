'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import { translations } from '../translations';
import { getApiBase } from '../apiConfig';

declare global {
    interface Window {
        webkitSpeechRecognition: any;
        SpeechRecognition: any;
    }
}

export default function Dashboard() {
    const router = useRouter();
    const [lang, setLang] = useState('en');
    const [fasting, setFasting] = useState('');
    const [postMeal, setPostMeal] = useState('');
    const [exercise, setExercise] = useState('None');
    const [diet, setDiet] = useState('Veg');
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [voiceResults, setVoiceResults] = useState({ food: [], exercise: [] });

    useEffect(() => {
        const savedLang = localStorage.getItem('lang') || 'en';
        console.log('Dashboard mounted, lang from storage:', savedLang);
        setLang(savedLang);
    }, []);

    const t = translations[lang].dashboard;

    const startListening = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = lang === 'en' ? 'en-IN' : 'kn-IN';
        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (event: any) => {
            const text = event.results[0][0].transcript;
            setTranscript(text);
            processVoice(text);
        };
        recognition.onend = () => setIsListening(false);
        recognition.start();
    };

    const processVoice = async (text: string) => {
        const res = await fetch(`${getApiBase()}/api/process-voice`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });
        const data = await res.json();
        setVoiceResults(data.keywords);

        const feedback = lang === 'en'
            ? `I heard: ${text}. Found ${data.keywords.food.length} items.`
            : `ನಾನು ಕೇಳಿಸಿಕೊಂಡೆ: ${text}. ${data.keywords.food.length} ಪದಾರ್ಥಗಳು ಪತ್ತೆಯಾಗಿವೆ.`;

        const utterance = new SpeechSynthesisUtterance(feedback);
        utterance.lang = lang === 'en' ? 'en-IN' : 'kn-IN';
        utterance.rate = 0.7; // Slow for elderly
        window.speechSynthesis.speak(utterance);
    };

    const handleSaveOnly = async () => {
        const foodStr = voiceResults.food.join(', ');
        const reading = {
            Fasting: fasting,
            PostMeal: postMeal,
            DietType: diet,
            Exercise: exercise,
            Notes: foodStr ? `Food from voice: ${foodStr}` : ''
        };

        const res = await fetch(`${getApiBase()}/api/save-reading`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(reading)
        });

        if (res.ok) {
            alert(lang === 'en' ? 'Data saved successfully!' : 'ಮಾಹಿತಿ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!');
            setFasting('');
            setPostMeal('');
            setTranscript('');
            setVoiceResults({ food: [], exercise: [] });
        }
    };

    const handleCheckHealth = async () => {
        console.log('Checking health with lang:', lang);
        const reading = { fasting, postMeal, diet, exercise, lang };
        const res = await fetch(`${getApiBase()}/api/predict-risk`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(reading)
        });
        const data = await res.json();

        // Persist for results pages
        localStorage.setItem('lastHealthData', JSON.stringify({
            ...data,
            input: reading,
            timestamp: new Date().toISOString()
        }));

        router.push('/recommendations');
    };

    const exerciseOptions = [
        { id: 'Walking', label: t.walking, iconPath: "M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7" },
        { id: 'Jogging', label: t.jogging, iconPath: "M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2V13h2V9.6l1.8-.7-1.6 8.1-4.9-1-.4 2 5.3 1.1z" },
        { id: 'Yoga', label: t.yoga, iconPath: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm4.59-12.42L10 14.17l-2.59-2.58L6 13l4 4 8-8z" },
        { id: 'None', label: t.none, iconPath: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" }
    ];

    return (
        <div className="container">
            <Navbar />

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', marginTop: '20px' }}>
                <div className="card">
                    <h2 style={{ fontSize: 'var(--text-xl)', color: '#1e3a8a' }}>{lang === 'en' ? 'Sugar Levels' : 'ಸಕ್ಕರೆ ಪ್ರಮಾಣ'}</h2>
                    <div style={{ marginTop: '24px' }}>
                        <div style={{ marginBottom: '24px' }}>
                            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '700', fontSize: 'var(--text-lg)' }}>{t.fasting}</label>
                            <input
                                type="number"
                                placeholder="e.g. 100"
                                value={fasting}
                                onChange={(e) => setFasting(e.target.value)}
                                style={{ padding: 'clamp(16px, 4vw, 24px)', fontSize: 'var(--text-lg)' }}
                            />
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '700', fontSize: 'var(--text-lg)' }}>{t.postMeal}</label>
                            <input
                                type="number"
                                placeholder="e.g. 140"
                                value={postMeal}
                                onChange={(e) => setPostMeal(e.target.value)}
                                style={{ padding: 'clamp(16px, 4vw, 24px)', fontSize: 'var(--text-lg)' }}
                            />
                        </div>

                        <div style={{ marginBottom: '32px' }}>
                            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '700', fontSize: 'var(--text-lg)' }}>{t.diet}</label>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                {['Veg', 'Egg', 'Non-Veg'].map(d => (
                                    <button
                                        key={d}
                                        onClick={() => setDiet(d)}
                                        className="btn"
                                        style={{
                                            background: diet === d ? 'var(--primary)' : 'white',
                                            color: diet === d ? 'white' : 'var(--foreground)',
                                            border: '2px solid' + (diet === d ? 'var(--primary)' : 'var(--border)'),
                                            width: 'auto', flex: 1, padding: 'clamp(12px, 3vw, 16px)', fontSize: 'var(--text-base)'
                                        }}
                                    >
                                        {d === 'Veg' ? t.veg : d === 'Egg' ? t.egg : t.nonVeg}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                            <button onClick={handleSaveOnly} className="btn btn-secondary" style={{ padding: '20px', fontSize: 'var(--text-lg)', flex: 1, minWidth: '150px' }}>
                                {t.save}
                            </button>
                            <button onClick={handleCheckHealth} className="btn btn-primary" style={{ padding: '20px', fontSize: 'var(--text-lg)', flex: 1, minWidth: '150px' }}>
                                {t.checkHealth}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h2 style={{ fontSize: 'var(--text-xl)', color: '#1e3a8a' }}>{t.exercise}</h2>
                    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '20px', marginTop: '24px' }}>
                        {exerciseOptions.map(opt => (
                            <button
                                key={opt.id}
                                onClick={() => setExercise(opt.id)}
                                className="card"
                                style={{
                                    border: exercise === opt.id ? '4px solid var(--primary)' : '2px solid var(--border)',
                                    marginBottom: '0',
                                    textAlign: 'center',
                                    padding: 'clamp(16px, 4vw, 32px)',
                                    backgroundColor: exercise === opt.id ? '#eff6ff' : 'white',
                                    cursor: 'pointer',
                                    minHeight: '140px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <svg width="clamp(32px, 8vw, 56px)" height="clamp(32px, 8vw, 56px)" viewBox="0 0 24 24" fill={exercise === opt.id ? "var(--primary)" : "var(--muted)"} style={{ marginBottom: '12px' }}>
                                    <path d={opt.iconPath} />
                                </svg>
                                <div style={{ fontWeight: '800', fontSize: 'var(--text-base)' }}>{opt.label}</div>
                            </button>
                        ))}
                    </div>

                    <div className="card" style={{ marginTop: '24px', background: '#f8fafc', border: '2px dashed var(--border)', padding: 'clamp(20px, 5vw, 32px)' }}>
                        <h3 style={{ marginBottom: '16px', fontSize: 'var(--text-lg)', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                            </svg>
                            {t.voiceTitle}
                        </h3>
                        <p style={{ fontSize: 'var(--text-base)', fontWeight: '600', marginBottom: '20px' }}>{t.voicePrompt}</p>

                        <button
                            onClick={startListening}
                            className={`btn ${isListening ? 'btn-secondary' : 'btn-primary'}`}
                            style={{ padding: '20px', fontSize: 'var(--text-lg)', borderRadius: '16px' }}
                        >
                            {isListening ? t.listening : t.tapToTalk}
                        </button>

                        {transcript && (
                            <div style={{ marginTop: '20px', padding: '16px', background: 'white', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                <p style={{ fontSize: '18px', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: '700' }}>
                                    {lang === 'en' ? 'I Heard' : 'ನಾನು ಕೇಳಿದ್ದು'}
                                </p>
                                <p style={{ fontSize: '24px', fontWeight: '600', marginTop: '8px' }}>&quot;{transcript}&quot;</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '40px' }}>
                <Link href="/sos" className="btn btn-critical" style={{ padding: 'clamp(20px, 5vw, 32px)', fontSize: 'var(--text-lg)', textDecoration: 'none', fontWeight: '900' }}>
                    {translations[lang].emergency_sos.toUpperCase()}
                </Link>
            </div>
        </div>
    );
}
