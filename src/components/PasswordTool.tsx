import React, { useState } from 'react';
import { Lock, ShieldCheck, ShieldAlert, Shield } from 'lucide-react';

export const PasswordTool = () => {
  const [password, setPassword] = useState('');

  const getStrength = (pwd: string) => {
    let score = 0;
    if (!pwd) return { score: 0, label: 'Enter a password', color: 'bg-slate-200' };
    if (pwd.length > 8) score++;
    if (pwd.length > 12) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score < 2) return { score, label: 'Weak', color: 'bg-red-500' };
    if (score < 4) return { score, label: 'Medium', color: 'bg-yellow-500' };
    return { score, label: 'Strong', color: 'bg-emerald-500' };
  };

  const strength = getStrength(password);

  return (
    <div className="glass-card p-6">
      <h3 className="text-xl font-semibold flex items-center gap-2 mb-6">
        <Lock className="text-indigo-600" />
        Password Strength Lab
      </h3>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Test a password</label>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type something..."
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-mono"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-end">
            <span className="text-sm font-medium text-slate-500">Strength: {strength.label}</span>
            {strength.score >= 4 ? <ShieldCheck className="text-emerald-500" /> : <ShieldAlert className="text-slate-300" />}
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${strength.color}`}
              style={{ width: `${(strength.score / 5) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <h4 className="font-semibold text-sm mb-2 text-slate-900">Why complexity matters?</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Simple passwords like "password123" can be cracked in seconds. A strong passphrase with 16+ characters could take centuries.
            </p>
          </div>
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
            <h4 className="font-semibold text-sm mb-2 text-emerald-900">Safe Practices</h4>
            <ul className="text-xs text-emerald-700 space-y-1 list-disc list-inside">
              <li>Use a Password Manager</li>
              <li>Enable MFA (Multi-Factor)</li>
              <li>Never reuse passwords</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
