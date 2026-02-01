'use client';

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { translations } from '../translations';
import { getApiBase } from '../apiConfig';

declare global {
    interface Window {
        webkitSpeechRecognition: any;
        SpeechRecognition: any;
    }
}

export default function VoicePage() {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [results, setResults] = useState<any>(null);
    const [lang, setLang] = useState('en');

    useEffect(() => {
        const savedLang = localStorage.getItem('lang') || 'en';
        setLang(savedLang);
    }, []);

    const t = translations[lang];

    const startListening = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert('Voice recognition not supported in this browser.');
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = lang === 'en' ? 'en-IN' : 'kn-IN';
        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);

        recognition.onresult = (event: any) => {
            const text = event.results[0][0].transcript;
            setTranscript(text);
            processVoice(text);
        };

        recognition.start();
    };

    const processVoice = async (text: string) => {
        const res = await fetch(`${getApiBase()}/api/process-voice`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });
        const data = await res.json();
        setResults(data.keywords);

        const feedback = lang === 'en'
            ? `I heard: ${text}. Found ${data.keywords.food.length} items.`
            : `ನಾನು ಕೇಳಿಸಿಕೊಂಡೆ: ${text}. ${data.keywords.food.length} ಪದಾರ್ಥಗಳು ಪತ್ತೆಯಾಗಿವೆ.`;

        speak(feedback);
    };

    const speak = (text: string) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang === 'en' ? 'en-IN' : 'kn-IN';
        utterance.rate = 0.8;
        window.speechSynthesis.speak(utterance);
    };

    return (
        <div className="container">
            <Navbar />
            <h1 style={{ marginBottom: '12px', fontSize: 'var(--text-2xl)' }}>{t.voiceTitle}</h1>
            <p className="text-muted" style={{ fontSize: 'var(--text-lg)', marginBottom: '40px' }}>
                {lang === 'en' ? 'Tap the button and talk naturally.' : 'ಬಟನ್ ಟ್ಯಾಪ್ ಮಾಡಿ ಮತ್ತು ಸಾಮಾನ್ಯವಾಗಿ ಮಾತನಾಡಿ.'}
            </p>

            <div className="card text-center" style={{ padding: 'clamp(40px, 10vw, 80px) 32px', border: '2px dashed var(--border)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <button
                    onClick={startListening}
                    className={`btn ${isListening ? 'btn-secondary' : 'btn-primary'}`}
                    style={{
                        width: 'clamp(180px, 50vw, 240px)',
                        height: 'clamp(180px, 50vw, 240px)',
                        borderRadius: '50%',
                        fontSize: 'clamp(24px, 6vw, 32px)',
                        boxShadow: isListening ? '0 0 40px var(--secondary)' : 'var(--shadow)',
                        margin: '0 auto'
                    }}
                >
                    {isListening
                        ? (lang === 'en' ? 'Listening...' : 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ...')
                        : (lang === 'en' ? 'Start Talking' : 'ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ')}
                </button>
            </div>

            {transcript && (
                <div className="card" style={{ marginTop: '32px' }}>
                    <h3 style={{ color: 'var(--muted)', fontSize: '18px', textTransform: 'uppercase' }}>
                        {lang === 'en' ? 'I Heard' : 'ನಾನು ಕೇಳಿದ್ದು'}
                    </h3>
                    <p style={{ fontSize: 'var(--text-lg)', fontWeight: '600', marginTop: '8px' }}>&quot;{transcript}&quot;</p>
                </div>
            )}

            {results && (
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginTop: '32px' }}>
                    <div className="card">
                        <h3 style={{ color: 'var(--primary)' }}>{lang === 'en' ? 'Food Found' : 'ಪತ್ತೆಯಾದ ಆಹಾರ'}</h3>
                        {results.food.length > 0 ? (
                            <ul style={{ paddingLeft: '24px', marginTop: '16px', fontSize: '22px' }}>
                                {results.food.map((f: string) => <li key={f} style={{ marginBottom: '8px' }}>{f}</li>)}
                            </ul>
                        ) : <p style={{ marginTop: '16px' }}>{lang === 'en' ? 'No items found.' : 'ಯಾವುದೂ ಕಂಡುಬಂದಿಲ್ಲ.'}</p>}
                    </div>

                    <div className="card">
                        <h3 style={{ color: 'var(--secondary)' }}>{lang === 'en' ? 'Activity Found' : 'ಪತ್ತೆಯಾದ ಚಟುವಟಿಕೆ'}</h3>
                        {results.exercise.length > 0 ? (
                            <ul style={{ paddingLeft: '24px', marginTop: '16px', fontSize: '22px' }}>
                                {results.exercise.map((e: string) => <li key={e} style={{ marginBottom: '8px' }}>{e}</li>)}
                            </ul>
                        ) : <p style={{ marginTop: '16px' }}>{lang === 'en' ? 'No items found.' : 'ಯಾವುದೂ ಕಂಡುಬಂದಿಲ್ಲ.'}</p>}
                    </div>
                </div>
            )}
        </div>
    );
}
