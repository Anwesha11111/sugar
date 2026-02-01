'use client';

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { translations } from '../translations';

export default function RecommendationsPage() {
    const [lang, setLang] = useState('en');
    const [data, setData] = useState<any>(null);
    const [isSpeaking, setIsSpeaking] = useState(false);

    useEffect(() => {
        const savedLang = localStorage.getItem('lang') || 'en';
        setLang(savedLang);

        const cached = localStorage.getItem('lastHealthData');
        if (cached) {
            setData(JSON.parse(cached));
        }
    }, []);

    const t = translations[lang];
    const rt = t.recommendationsPage;

    const speak = () => {
        if (!data || !data.recommendations) {
            return;
        }

        if (window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }

        const text = `${rt.speakPrompt}. ${t.dashboard.dietSuggestions}: ${data.recommendations.diet}. ${t.dashboard.exerciseSuggestions}: ${data.recommendations.exercise}.`;

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang === 'en' ? 'en-IN' : 'kn-IN';
        utterance.rate = 0.9; // Moderate speed
        utterance.pitch = 1.0; // Normal pitch for better clarity

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = (e) => {
            console.error('Speech error:', e);
            setIsSpeaking(false);
        };

        // Function to set voice and speak
        const speakWithVoice = () => {
            const voices = window.speechSynthesis.getVoices();
            console.log('Available voices:', voices.map(v => v.name + ' (' + v.lang + ')'));

            let selectedVoice = null;

            if (lang === 'kn') {
                // Try to find Kannada voices in order of preference
                selectedVoice = voices.find(v => v.lang.startsWith('kn')) ||
                    voices.find(v => v.name.includes('Kannada')) ||
                    voices.find(v => v.name.includes('Kalpana')) ||
                    voices.find(v => v.lang.startsWith('hi')) || // Hindi as fallback for Indian languages
                    voices.find(v => v.lang === 'en-IN');
            } else {
                // English voice selection
                selectedVoice = voices.find(v => v.lang === 'en-IN') ||
                    voices.find(v => v.name.includes('Female')) ||
                    voices.find(v => v.lang.startsWith('en'));
            }

            if (selectedVoice) {
                utterance.voice = selectedVoice;
                console.log('Selected voice:', selectedVoice.name, selectedVoice.lang);
            } else {
                console.warn('No suitable voice found, using default');
            }

            window.speechSynthesis.speak(utterance);
        };

        // Ensure voices are loaded before speaking
        if (window.speechSynthesis.getVoices().length === 0) {
            window.speechSynthesis.onvoiceschanged = () => {
                speakWithVoice();
            };
        } else {
            speakWithVoice();
        }
    };

    if (!data) {
        return (
            <div className="container">
                <Navbar />
                <div className="card" style={{ marginTop: '40px', textAlign: 'center' }}>
                    <h2>{lang === 'en' ? 'No data found. Please check health in dashboard first.' : 'ಯಾವುದೂ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೊದಲು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ.'}</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <Navbar />

            <header style={{ marginTop: '20px', marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                <h1 style={{ color: '#1e3a8a', fontSize: 'var(--text-2xl)', margin: 0 }}>{rt.title}</h1>
                <button
                    onClick={speak}
                    className={`btn ${isSpeaking ? 'btn-critical' : 'btn-secondary'}`}
                    style={{ width: 'auto', padding: '12px 24px', fontSize: 'var(--text-base)', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '12px', margin: 0 }}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    </svg>
                    {isSpeaking ? (lang === 'en' ? 'Stop Speaking' : 'ನಿಲ್ಲಿಸಿ') : rt.listen}
                </button>
            </header>

            <div className="grid" style={{ gap: '24px' }}>
                <div className="card" style={{ borderLeft: 'clamp(8px, 2vw, 16px) solid var(--accent)', padding: 'clamp(20px, 5vw, 40px)' }}>
                    <h2 style={{ color: 'var(--accent)', marginBottom: '20px', fontSize: 'var(--text-xl)' }}>
                        {t.dashboard.dietSuggestions}
                    </h2>
                    <p style={{ fontSize: 'var(--text-lg)', lineHeight: '1.6', color: '#334155' }}>
                        {data.recommendations.diet}
                    </p>
                </div>

                <div className="card" style={{ borderLeft: 'clamp(8px, 2vw, 16px) solid var(--secondary)', padding: 'clamp(20px, 5vw, 40px)' }}>
                    <h2 style={{ color: 'var(--secondary)', marginBottom: '20px', fontSize: 'var(--text-xl)' }}>
                        {t.dashboard.exerciseSuggestions}
                    </h2>
                    <p style={{ fontSize: 'var(--text-lg)', lineHeight: '1.6', color: '#334155' }}>
                        {data.recommendations.exercise}
                    </p>
                </div>
            </div>
        </div>
    );
}
