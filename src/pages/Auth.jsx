import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function Auth() {
    const [isSignUp, setIsSignUp] = useState(false);
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleAuth = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        if (isForgotPassword) {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: window.location.origin,
            });
            if (error) {
                setMessage(error.message);
            } else {
                setMessage('Password reset link sent! Check your email.');
            }
        } else if (isSignUp) {
            const { error } = await supabase.auth.signUp({ email, password });
            if (error) {
                setMessage(error.message);
            } else {
                setMessage('Account created! Logging you in...');
            }
        } else {
            const { error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) {
                setMessage(error.message);
            }
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] p-4">
            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-extrabold text-white">TaskFlow</h1>
                    <p className="text-sm text-slate-400 mt-1">
                        {isSignUp ? 'Create your account to get started' : 'Welcome back! Sign in to continue'}
                    </p>
                </div>

                <form onSubmit={handleAuth} className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1">Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                        />
                    </div>
                    {!isForgotPassword && (
                        <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1">Password</label>
                            <input
                                type="password"
                                required
                                minLength={6}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                            />
                        </div>
                    )}

                    {!isSignUp && !isForgotPassword && (
                        <div className="text-right">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsForgotPassword(true);
                                    setMessage('');
                                }}
                                className="text-xs text-indigo-400 hover:underline"
                            >
                                Forgot Password?
                            </button>
                        </div>
                    )}
                    {message && (
                        <p className="text-xs text-amber-400 bg-amber-950/40 border border-amber-800/50 rounded-lg p-2.5">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition disabled:opacity-50"
                    >
                        {loading ? 'Please wait...' : isSignUp ? 'Sign Up' : 'Sign In'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        type="button"
                        onClick={() => {
                            setIsSignUp(!isSignUp);
                            setMessage('');
                        }}
                        className="text-xs text-indigo-400 hover:underline"
                    >
                        {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
                    </button>
                </div>
            </div>
        </div>
    );
}