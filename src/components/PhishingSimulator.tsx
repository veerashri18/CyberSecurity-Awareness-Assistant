import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, AlertCircle, CheckCircle2, MousePointer2, Info } from 'lucide-react';

export const PhishingSimulator = () => {
  const [revealed, setRevealed] = useState(false);

  const redFlags = [
    { id: 1, top: '15%', left: '10%', label: 'Suspicious Sender', detail: 'The domain "microsoft-security-alert.com" is not official.' },
    { id: 2, top: '35%', left: '5%', label: 'Urgent Language', detail: '"Immediate action required" is a common tactic to cause panic.' },
    { id: 3, top: '65%', left: '40%', label: 'Suspicious Link', detail: 'Hovering shows the link goes to a non-Microsoft site.' },
    { id: 4, top: '25%', left: '80%', label: 'Generic Greeting', detail: '"Dear User" instead of your actual name.' },
  ];

  return (
    <div className="glass-card p-6 overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <Mail className="text-indigo-600" />
          Spot the Phish
        </h3>
        <button 
          onClick={() => setRevealed(!revealed)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          {revealed ? 'Hide Red Flags' : 'Reveal Red Flags'}
        </button>
      </div>

      <div className="relative bg-white border border-slate-200 rounded-xl p-8 shadow-inner min-h-[400px]">
        {/* Email Header */}
        <div className="border-b border-slate-100 pb-4 mb-4">
          <div className="flex gap-2 text-sm text-slate-500 mb-1">
            <span className="font-semibold">From:</span>
            <span className={revealed ? 'text-red-500 font-bold bg-red-50 px-1 rounded' : ''}>
              Microsoft Security <span className="italic">&lt;alerts@microsoft-security-alert.com&gt;</span>
            </span>
          </div>
          <div className="flex gap-2 text-sm text-slate-500">
            <span className="font-semibold">Subject:</span>
            <span className={revealed ? 'text-red-500 font-bold bg-red-50 px-1 rounded' : ''}>
              IMMEDIATE ACTION REQUIRED: Your account has been compromised!
            </span>
          </div>
        </div>

        {/* Email Body */}
        <div className="text-slate-700 space-y-4">
          <p className={revealed ? 'text-red-500 font-bold bg-red-50 px-1 rounded inline-block' : ''}>Dear User,</p>
          <p>
            We have detected unusual activity on your account. To prevent unauthorized access, we have temporarily locked your profile.
          </p>
          <p>
            Please click the button below to verify your identity and restore access. Failure to do so within 24 hours will result in permanent account deletion.
          </p>
          <div className="py-6 text-center">
            <div className={`inline-block px-8 py-3 bg-blue-600 text-white rounded font-medium cursor-pointer relative group ${revealed ? 'ring-4 ring-red-400' : ''}`}>
              Verify Account Now
              {!revealed && (
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  https://bit.ly/secure-login-3921
                </div>
              )}
            </div>
          </div>
          <p className="text-sm text-slate-500">
            Thank you,<br />
            The Security Team
          </p>
        </div>

        {/* Red Flag Overlays */}
        <AnimatePresence>
          {revealed && redFlags.map((flag) => (
            <motion.div
              key={flag.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute group"
              style={{ top: flag.top, left: flag.left }}
            >
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg cursor-help animate-pulse">
                <AlertCircle size={20} />
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-900 text-white text-xs p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                <p className="font-bold mb-1">{flag.label}</p>
                {flag.detail}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      <div className="mt-4 p-4 bg-indigo-50 rounded-xl flex gap-3 items-start">
        <Info className="text-indigo-600 shrink-0 mt-1" size={18} />
        <p className="text-sm text-indigo-900">
          <strong>Tip:</strong> Always hover your mouse over links before clicking. The real destination will appear in the bottom corner of your browser.
        </p>
      </div>
    </div>
  );
};
