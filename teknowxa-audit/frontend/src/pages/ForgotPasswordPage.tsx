import React, { useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const ForgotPasswordPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/auth/forgot-password', { email });
            setSubmitted(true);
            toast.success('Password reset link sent to your email');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Error sending reset link');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-surface-900 to-surface-800">
            <div className="bg-surface-800 p-8 rounded-lg shadow-lg w-full max-w-md border border-surface-700">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-200">Forgot Password?</h1>
                    <p className="text-gray-400 mt-2">
                        Enter your email address and we'll send you a link to reset your password.
                    </p>
                </div>

                {submitted ? (
                    <div className="text-center">
                        <div className="bg-green-600/20 text-green-400 p-4 rounded-lg mb-4">
                            ✓ Check your email for password reset link
                        </div>
                        <a href="/login" className="text-primary-400 hover:text-primary-300">
                            Back to Login
                        </a>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full p-3 border border-surface-700 rounded-lg mb-4 bg-surface-900 text-gray-200"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 transition disabled:opacity-50"
                        >
                            {loading ? 'Sending...' : 'Send Reset Link'}
                        </button>
                    </form>
                )}

                <div className="text-center mt-4">
                    <a href="/login" className="text-gray-400 hover:text-gray-300 text-sm">
                        ← Back to Login
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;