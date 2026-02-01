'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../components/Navbar';

export default function AuthPage() {
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = (e: any) => {
        e.preventDefault();
        if (password === 'admin123') {
            router.push('/dashboard');
        } else {
            alert('Incorrect password. For now, use: admin123');
        }
    };

    return (
        <div className="container">
            <header className="text-center py-12">
                <h1 className="text-primary"><span role="img" aria-label="stethoscope">🩺</span> Admin Login</h1>
                <p className="text-muted">Enter your password to access the health dashboard.</p>
            </header>

            <div className="card" style={{ maxWidth: '500px', margin: '0 auto' }}>
                <form onSubmit={handleLogin}>
                    <div style={{ marginBottom: '24px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Password</label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">
                        <span role="img" aria-label="unlock">🔓</span> Unlock Dashboard
                    </button>
                </form>

                <p className="text-muted" style={{ fontSize: '16px', marginTop: '16px', textAlign: 'center' }}>
                    Tip: This helps keep your health data private.
                </p>
            </div>
        </div>
    );
}
