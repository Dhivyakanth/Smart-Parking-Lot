import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Car, Lock, Mail, User, ShieldCheck, ArrowRight } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';

export const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Operator'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (register(formData.name, formData.email, formData.password, formData.role)) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-app-bg dark:bg-app-darkBg flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex p-4 bg-sidebar-gradient rounded-3xl shadow-saas mb-2">
            <Car className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            Create Account
          </h1>
          <p className="text-xs text-app-subtext">Join ParkSphere AI Parking Platform</p>
        </div>

        <GlassCard className="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Alexander Wright"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border text-xs font-medium text-app-text dark:text-white focus:ring-2 focus:ring-ocean/40"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border text-xs font-medium text-app-text dark:text-white focus:ring-2 focus:ring-ocean/40"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Initial Account Role
              </label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border text-xs font-bold text-app-text dark:text-white focus:ring-2 focus:ring-ocean/40"
              >
                <option value="Operator">Parking Operator</option>
                <option value="Admin">Administrator</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-ocean hover:bg-terracotta text-white font-extrabold text-xs rounded-xl shadow-saas flex items-center justify-center gap-2 transition-all"
            >
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
};
