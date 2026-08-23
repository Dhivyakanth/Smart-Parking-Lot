import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Car, Lock, Mail, ArrowRight } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const ok = await login(email, password);
    setSubmitting(false);
    if (ok) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-app-bg dark:bg-app-darkBg flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header Logo */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-4 bg-sidebar-gradient rounded-3xl shadow-saas mb-2">
            <Car className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            ParkSphere <span className="text-ocean">AI</span>
          </h1>
          <p className="text-xs text-app-subtext">Enterprise Smart Parking Management Platform</p>
        </div>

        <GlassCard className="p-8 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border text-xs font-medium text-app-text dark:text-white focus:ring-2 focus:ring-ocean/40"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border text-xs font-medium text-app-text dark:text-white focus:ring-2 focus:ring-ocean/40"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-ocean hover:bg-terracotta text-white font-extrabold text-xs rounded-xl shadow-saas flex items-center justify-center gap-2 transition-all disabled:opacity-60"
            >
              <span>{submitting ? 'Signing In…' : 'Sign In to Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-[11px] text-app-subtext">
            No account? <Link to="/register" className="font-bold text-ocean hover:underline">Register here</Link>
          </p>
        </GlassCard>
      </div>
    </div>
  );
};
