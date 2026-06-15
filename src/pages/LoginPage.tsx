import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/UI/Button';
import { UserIcon, LockIcon } from '../components/Icons';

export default function LoginPage() {
    const { login } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();
    const [loginId, setLoginId] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!loginId || !password) {
            setError('Harap isi semua field.');
            return;
        }

        setLoading(true);
        const success = await login(loginId, password);
        setLoading(false);

        if (success) {
            addToast('Login berhasil!', 'success');
            navigate('/dashboard');
        } else {
            setError('Login ID atau password salah.');
            addToast('Login gagal. Periksa kredensial Anda.', 'error');
        }
    }, [loginId, password, login, navigate, addToast]);

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-header">
                    <h1 className="login-title">Admin Login</h1>
                    <p className="login-subtitle">Masuk ke panel admin Websiteemaker</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit} noValidate>
                    {error && <div className="login-error" role="alert">{error}</div>}

                    <div className="form-group">
                        <label htmlFor="login-id" className="form-label">Login ID</label>
                        <div className="form-input-icon">
                            <UserIcon size={18} />
                            <input
                                id="login-id"
                                type="text"
                                className="form-input"
                                value={loginId}
                                onChange={e => setLoginId(e.target.value)}
                                placeholder="Masukkan login ID"
                                autoComplete="username"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="login-password" className="form-label">Password</label>
                        <div className="form-input-icon">
                            <LockIcon size={18} />
                            <input
                                id="login-password"
                                type="password"
                                className="form-input"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="Masukkan password"
                                autoComplete="current-password"
                                required
                            />
                        </div>
                    </div>

                    <Button type="submit" variant="primary" fullWidth disabled={loading}>
                        {loading ? 'Memproses...' : 'Login'}
                    </Button>
                </form>
            </div>
        </div>
    );
}